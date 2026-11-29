
import { useState } from 'react'
import Header from '../../components/layout/Header'
import {
  User, Mail, Camera, X, LockKeyhole, Eye, EyeOff,
} from 'lucide-react'

// ==================================================
// 1. DEFAULT DATA & CONFIGURATION
// ==================================================

const initialData = {
  name: 'Mohamed Abdellatif',
  email: 'mohamedabdellatifelabd@gmail.com',
  phone: '+20 1095860599',
  job: 'React Frontend Developer',
}

const defaultActivityAlerts = {
  taskAssigned: true,
  taskDue: true,
  projectStatus: false,
  newMessages: true,
  mentions: true,
}

const notificationOptions = [
  {
    name: 'email',
    title: 'Email notifications',
    description: 'Receive updates about tasks and projects by email',
  },
  {
    name: 'push',
    title: 'Push notifications',
    description: 'Get real-time alerts on your device',
  },
  {
    name: 'weekly',
    title: 'Weekly report',
    description: 'Receive a summary of your team performance every week',
  },
]

const channelOptions = [
  notificationOptions[0],
  notificationOptions[1],
  {
    name: 'sms',
    title: 'SMS notifications',
    description: 'Receive urgent alerts by text message',
  },
]

const activityOptions = [
  { name: 'taskAssigned', label: 'Task assigned to me' },
  { name: 'taskDue', label: 'Task due soon' },
  { name: 'projectStatus', label: 'Project status changes' },
  { name: 'newMessages', label: 'New messages' },
  { name: 'mentions', label: 'Mentions & comments' },
]

// ==================================================
// 2. LOCAL STORAGE HELPERS
// ==================================================

// Load previously saved profile information.
function loadProfile() {
  try {
    const saved = localStorage.getItem('settingsProfile')

    if (saved) {
      const parsed = JSON.parse(saved)

      return {
        formData: { ...initialData, ...parsed.formData },
        photo: parsed.photo || null,
      }
    }
  } catch (error) {
    console.error('Could not load profile:', error)
  }

  return {
    formData: { ...initialData },
    photo: null,
  }
}

// Load previously saved activity alerts.
function loadActivityAlerts() {
  try {
    const saved = localStorage.getItem('activityAlerts')

    return saved
      ? { ...defaultActivityAlerts, ...JSON.parse(saved) }
      : { ...defaultActivityAlerts }
  } catch {
    return { ...defaultActivityAlerts }
  }
}

// ==================================================
// 3. SETTINGS COMPONENT
// ==================================================

export default function Settings() {

  // ------------------------------------------------
  // 3.1 PROFILE STATES
  // ------------------------------------------------

  const [savedProfile, setSavedProfile] = useState(loadProfile)

  const [formData, setFormData] = useState(savedProfile.formData)
  const [profileImage, setProfileImage] = useState(savedProfile.photo)

  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  // ------------------------------------------------
  // 3.2 NOTIFICATION STATES
  // ------------------------------------------------

  const [notificationPreferences, setNotificationPreferences] = useState({
    email: true,
    push: true,
    weekly: false,
  })

  const [notificationChannels, setNotificationChannels] = useState({
    email: true,
    push: true,
    sms: false,
  })

  // ------------------------------------------------
  // 3.3 LANGUAGE & REGION STATE
  // ------------------------------------------------

  const [languageSettings, setLanguageSettings] = useState({
    language: 'English',
    timeZone: '(GMT+02:00) Cairo',
    dateFormat: 'DD-MM-YYYY',
    timeFormat: '12-hour',
  })

  // ------------------------------------------------
  // 3.4 ACTIVITY ALERTS STATE
  // ------------------------------------------------

  const [activityAlerts, setActivityAlerts] = useState(loadActivityAlerts)

  // ------------------------------------------------
  // 3.5 PASSWORD STATES
  // ------------------------------------------------

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [showPasswords, setShowPasswords] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  })

  // ==================================================
  // 4. PROFILE LOGIC
  // ==================================================

  // Generate initials from the user's full name.
  const initials = formData.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

  // Update profile input values.
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }))

    setMessage('')
  }

  // Validate and upload a profile image.
  const handleImageChange = (e) => {
    const file = e.target.files[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setMessage('Please select a valid image.')
      e.target.value = ''
      return
    }

    if (file.size > 1024 * 1024) {
      setMessage('Image size must be less than 1 MB.')
      e.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      setProfileImage(reader.result)
      setMessage('')
    }

    reader.onerror = () => {
      setMessage('Could not upload the image. Please try again.')
    }

    reader.readAsDataURL(file)
    e.target.value = ''
  }

  // Remove the selected profile image.
  const handleRemoveImage = () => {
    setProfileImage(null)
    setMessage('')
  }

  // Restore the last saved profile.
  const handleCancel = () => {
    try {
      const saved = localStorage.getItem('settingsProfile')

      if (saved) {
        const parsed = JSON.parse(saved)

        const latestSaved = {
          formData: { ...initialData, ...parsed.formData },
          photo: parsed.photo || null,
        }

        setSavedProfile(latestSaved)
        setFormData(latestSaved.formData)
        setProfileImage(latestSaved.photo)
      } else {
        setFormData({ ...initialData })
        setProfileImage(null)
      }
    } catch (error) {
      console.error('Could not restore saved profile:', error)
      setFormData(savedProfile.formData)
      setProfileImage(savedProfile.photo)
    }

    setErrors({})
    setMessage('')
  }

  // Validate profile data and save it locally.
  const handleSave = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.'
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = 'Please enter a valid email address.'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      setMessage('')
      return
    }

    const updatedProfile = {
      formData: {
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
      },
      photo: profileImage,
    }

    try {
      localStorage.setItem(
        'settingsProfile',
        JSON.stringify(updatedProfile)
      )

      setFormData(updatedProfile.formData)
      setSavedProfile(updatedProfile)
      setErrors({})
      setMessage('Changes saved successfully!')
    } catch (error) {
      console.error('Could not save profile:', error)
      setMessage('Could not save your changes. Please try again.')
    }
  }

  // ==================================================
  // 5. NOTIFICATION HANDLERS
  // ==================================================

  // Toggle notification preferences.
  const handleNotificationToggle = (name) => {
    setNotificationPreferences((prev) => {
      const updated = {
        ...prev,
        [name]: !prev[name],
      }

      localStorage.setItem(
        'notificationPreferences',
        JSON.stringify(updated)
      )

      return updated
    })
  }

  // Toggle notification channels.
  const handleChannelToggle = (name) => {
    setNotificationChannels((prev) => {
      const updated = {
        ...prev,
        [name]: !prev[name],
      }

      localStorage.setItem(
        'notificationChannels',
        JSON.stringify(updated)
      )

      return updated
    })
  }

  // ==================================================
  // 6. ACTIVITY ALERTS HANDLER
  // ==================================================

  const handleActivityToggle = (name) => {
    setActivityAlerts((prev) => {
      const updated = {
        ...prev,
        [name]: !prev[name],
      }

      try {
        localStorage.setItem(
          'activityAlerts',
          JSON.stringify(updated)
        )
      } catch (error) {
        console.error('Could not save activity alerts:', error)
      }

      return updated
    })
  }

  // ==================================================
  // 7. PASSWORD VISIBILITY HANDLER
  // ==================================================

  const togglePasswordVisibility = (name) => {
    setShowPasswords((prev) => ({
      ...prev,
      [name]: !prev[name],
    }))
  }

  // ==================================================
  // 8. PAGE UI (JSX)
  // ==================================================

  return (
    <>
      <Header
        title="Settings"
        subtitle="Manage your account and application preferences"
      />

      {/* ==========================================
          SECTION 1: PROFILE
      ========================================== */}

      <h2 className="mb-5 border-l-4 border-primary pl-2 text-2xl font-semibold text-slate-900 sm:text-3xl">
        Profile
      </h2>

      {/* Profile Information Card */}
      <section className="rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-6">

        <div className="mb-5">
          <h3 className="text-base font-semibold text-slate-900">
            Profile Information
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Update your personal details and photo
          </p>
        </div>

        {/* Profile Picture */}
        <div className="mb-6 flex flex-wrap items-center gap-4">

          <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-600 text-lg font-semibold text-white">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              initials || '?'
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor="profile-image"
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-slate-700 transition-all duration-200 hover:border-primary hover:bg-blue-50 hover:text-primary"
            >
              <Camera size={16} />
              Upload Photo
            </label>

            <input
              id="profile-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />

            {profileImage && (
              <button
                type="button"
                onClick={handleRemoveImage}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-red-500 transition-all duration-200 hover:bg-red-50 active:scale-95"
              >
                <X size={16} />
                Remove
              </button>
            )}
          </div>
        </div>

        {/* Personal Information Fields */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2">

          {/* Full Name */}
          <div>
            <label className="mb-1 block text-sm text-slate-700">
              Full Name
            </label>

            <div className="relative">
              <User
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`h-10 w-full rounded-xl border bg-white pl-10 pr-3 text-sm text-slate-600 outline-none focus:border-primary ${
                  errors.name ? 'border-red-500' : 'border-line'
                }`}
              />
            </div>

            {errors.name && (
              <p className="mt-1 text-xs text-red-500">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label className="mb-1 block text-sm text-slate-700">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`h-10 w-full rounded-xl border bg-white pl-10 pr-3 text-sm text-slate-600 outline-none focus:border-primary ${
                  errors.email ? 'border-red-500' : 'border-line'
                }`}
              />
            </div>

            {errors.email && (
              <p className="mt-1 text-xs text-red-500">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label className="mb-1 block text-sm text-slate-700">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="h-10 w-full rounded-xl border border-line bg-white px-3 text-sm text-slate-600 outline-none focus:border-primary"
            />
          </div>

          {/* Job Title */}
          <div>
            <label className="mb-1 block text-sm text-slate-700">
              Job Title
            </label>

            <input
              type="text"
              name="job"
              value={formData.job}
              onChange={handleChange}
              className="h-10 w-full rounded-xl border border-line bg-white px-3 text-sm text-slate-600 outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* Profile Save Message */}
        {message && (
          <p
            className={`mt-4 text-sm ${
              message.includes('successfully')
                ? 'text-green-600'
                : 'text-red-500'
            }`}
          >
            {message}
          </p>
        )}

        {/* Profile Action Buttons */}
        <div className="mt-6 flex flex-col-reverse justify-end gap-3 sm:flex-row">

          <button
            type="button"
            onClick={handleCancel}
            className="h-[38px] w-full rounded-xl border border-line bg-white text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary hover:bg-blue-50 hover:text-primary hover:shadow-md active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-[117px]"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="h-[38px] w-full rounded-xl bg-primary text-sm font-medium text-white shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-[190px]"
          >
            Save Changes
          </button>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: NOTIFICATION
      ========================================== */}

      <h2 className="mb-5 mt-8 border-l-4 border-primary pl-2 text-2xl font-semibold text-slate-900 sm:text-3xl">
        Notification
      </h2>

      {/* Notification Preferences Card */}
      <section className="rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-6">

        <h3 className="mb-6 text-lg font-semibold text-slate-900">
          Notification Preferences
        </h3>

        {notificationOptions.map((option, index) => (
          <div
            key={option.name}
            className={`flex items-center justify-between gap-4 ${
              index !== notificationOptions.length - 1 ? 'mb-5' : ''
            }`}
          >
            <div>
              <h4 className="text-sm font-medium text-slate-900">
                {option.title}
              </h4>

              <p className="mt-1 text-sm text-slate-500">
                {option.description}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-label={option.title}
              aria-checked={notificationPreferences[option.name]}
              onClick={() => handleNotificationToggle(option.name)}
              className={`relative h-[30px] w-12 shrink-0 rounded-full transition-colors ${
                notificationPreferences[option.name]
                  ? 'bg-primary'
                  : 'bg-slate-200'
              }`}
            >
              <span
                className={`absolute top-1 h-[22px] w-[22px] rounded-full bg-white shadow-sm transition-all ${
                  notificationPreferences[option.name]
                    ? 'left-[23px]'
                    : 'left-1'
                }`}
              />
            </button>
          </div>
        ))}
      </section>

      {/* Notification Channels Card */}
      <section className="mt-6 rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-6">

        <h3 className="text-lg font-semibold text-slate-900">
          Notification Channels
        </h3>

        <p className="mb-6 mt-1 text-sm text-slate-500">
          Choose how you want to be notified
        </p>

        {channelOptions.map((option, index) => (
          <div
            key={option.name}
            className={`flex items-center justify-between gap-4 ${
              index !== channelOptions.length - 1 ? 'mb-4' : ''
            }`}
          >
            <div>
              <h4 className="text-sm font-medium text-slate-900">
                {option.title}
              </h4>

              <p className="mt-1 text-sm text-slate-500">
                {option.description}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-label={option.title}
              aria-checked={notificationChannels[option.name]}
              onClick={() => handleChannelToggle(option.name)}
              className={`relative h-[30px] w-[52px] shrink-0 rounded-full transition-colors ${
                notificationChannels[option.name]
                  ? 'bg-primary'
                  : 'bg-slate-200'
              }`}
            >
              <span
                className={`absolute top-1 h-[22px] w-[22px] rounded-full bg-white shadow-sm transition-all ${
                  notificationChannels[option.name]
                    ? 'left-[26px]'
                    : 'left-1'
                }`}
              />
            </button>
          </div>
        ))}
      </section>

      {/* ==========================================
          SECTION 3: LANGUAGE & REGION
      ========================================== */}

      <section className="mt-6 rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-6">

        <h3 className="text-lg font-semibold text-slate-900">
          Language & Region
        </h3>

        <p className="mb-6 mt-1 text-sm text-slate-500">
          Set your language, time zone and formats
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {[
            {
              label: 'Language',
              name: 'language',
              options: ['English', 'Arabic'],
            },
            {
              label: 'Time Zone',
              name: 'timeZone',
              options: [
                '(GMT+02:00) Cairo',
                '(GMT+00:00) London',
                '(GMT-05:00) New York',
              ],
            },
            {
              label: 'Date Format',
              name: 'dateFormat',
              options: [
                'DD-MM-YYYY',
                'MM-DD-YYYY',
                'YYYY-MM-DD',
              ],
            },
            {
              label: 'Time Format',
              name: 'timeFormat',
              options: ['12-hour', '24-hour'],
            },
          ].map((field) => (
            <div key={field.name}>
              <label className="mb-2 block text-sm text-slate-500">
                {field.label}
              </label>

              <select
                value={languageSettings[field.name]}
                onChange={(e) =>
                  setLanguageSettings((prev) => ({
                    ...prev,
                    [field.name]: e.target.value,
                  }))
                }
                className="h-[46px] w-full rounded-xl border border-line bg-white px-3 text-sm text-slate-700 outline-none focus:border-primary"
              >
                {field.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          SECTION 4: SECURITY
      ========================================== */}

      <h2 className="mb-5 mt-8 border-l-4 border-primary pl-2 text-2xl font-semibold text-slate-900 sm:text-3xl">
        Security
      </h2>

      {/* Activity Alerts Card */}
      <section className="rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-6">

        <h3 className="text-lg font-semibold text-slate-900">
          Activity Alerts
        </h3>

        <p className="mb-5 mt-1 text-sm text-slate-500">
          Pick the events you want to hear about
        </p>

        {activityOptions.map((alert, index) => (
          <div
            key={alert.name}
            className={`flex items-center justify-between gap-4 py-3 ${
              index !== activityOptions.length - 1
                ? 'border-b border-line'
                : ''
            }`}
          >
            <span className="text-sm font-medium text-slate-900">
              {alert.label}
            </span>

            <button
              type="button"
              role="switch"
              aria-label={alert.label}
              aria-checked={activityAlerts[alert.name]}
              onClick={() => handleActivityToggle(alert.name)}
              className={`relative h-[30px] w-12 shrink-0 rounded-full transition-colors ${
                activityAlerts[alert.name]
                  ? 'bg-primary'
                  : 'bg-slate-200'
              }`}
            >
              <span
                className={`absolute top-1 h-[22px] w-[22px] rounded-full bg-white shadow-sm transition-all ${
                  activityAlerts[alert.name]
                    ? 'left-[23px]'
                    : 'left-1'
                }`}
              />
            </button>
          </div>
        ))}
      </section>

      {/* ==========================================
          SECTION 5: CHANGE PASSWORD
      ========================================== */}

      <section className="mt-6 rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-6">

        <h3 className="text-lg font-semibold text-slate-900">
          Change Password
        </h3>

        <p className="mb-6 mt-1 text-sm text-slate-500">
          Keep your account safe with a strong password
        </p>

        {/* Current Password */}
        <div className="mb-5">
          <label className="mb-2 block text-sm text-slate-600">
            Current Password
          </label>

          <div className="relative">
            <LockKeyhole
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type={showPasswords.currentPassword ? 'text' : 'password'}
              value={passwordData.currentPassword}
              onChange={(e) =>
                setPasswordData((prev) => ({
                  ...prev,
                  currentPassword: e.target.value,
                }))
              }
              placeholder="Enter current password"
              autoComplete="current-password"
              className="h-11 w-full rounded-xl border border-line bg-white pl-10 pr-11 text-sm text-slate-700 outline-none focus:border-primary"
            />

            <button
              type="button"
              aria-label={
                showPasswords.currentPassword
                  ? 'Hide password'
                  : 'Show password'
              }
              onClick={() => togglePasswordVisibility('currentPassword')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
            >
              {showPasswords.currentPassword
                ? <EyeOff size={18} />
                : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* New Password & Confirm Password */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {[
            {
              name: 'newPassword',
              label: 'New Password',
              placeholder: 'Enter new password',
            },
            {
              name: 'confirmPassword',
              label: 'Confirm New Password',
              placeholder: 'Re-enter new password',
            },
          ].map((field) => (
            <div key={field.name}>
              <label className="mb-2 block text-sm text-slate-600">
                {field.label}
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPasswords[field.name] ? 'text' : 'password'}
                  value={passwordData[field.name]}
                  onChange={(e) =>
                    setPasswordData((prev) => ({
                      ...prev,
                      [field.name]: e.target.value,
                    }))
                  }
                  placeholder={field.placeholder}
                  autoComplete="new-password"
                  className="h-11 w-full rounded-xl border border-line bg-white pl-10 pr-11 text-sm text-slate-700 outline-none focus:border-primary"
                />

                <button
                  type="button"
                  aria-label={
                    showPasswords[field.name]
                      ? 'Hide password'
                      : 'Show password'
                  }
                  onClick={() => togglePasswordVisibility(field.name)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                >
                  {showPasswords[field.name]
                    ? <EyeOff size={18} />
                    : <Eye size={18} />}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Password Requirements */}
        <p className="mt-2 text-xs text-slate-500">
          Use at least 8 characters, including numbers and symbols.
        </p>

        {/* Update Password Button */}
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            className="h-[38px] w-full rounded-xl bg-primary text-sm font-medium text-white shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-[190px]"
          >
            Update Password
          </button>
        </div>
      </section>
    </>
  )
}
