
import { useEffect, useState } from 'react'
import Header from '../../components/layout/Header'
import { User, Mail, Camera, X, LockKeyhole, Eye, EyeOff } from 'lucide-react'
import {
  changeUserPassword,
  getSettingsPreferences,
  getSettingsProfile,
  removeProfilePhoto,
  saveSettingsPreferences,
  saveSettingsProfile,
  uploadProfilePhoto,
} from '../../services/settings'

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

const profileFields = [
  { name: 'name', label: 'Full Name', type: 'text', icon: User },
  { name: 'email', label: 'Email Address', type: 'email', icon: Mail },
  { name: 'phone', label: 'Phone Number', type: 'tel' },
  { name: 'job', label: 'Job Title', type: 'text' },
]

const languageFields = [
  { name: 'language', label: 'Language', options: ['English', 'Arabic'] },
  {
    name: 'timeZone',
    label: 'Time Zone',
    options: ['(GMT+02:00) Cairo', '(GMT+00:00) London', '(GMT-05:00) New York'],
  },
  {
    name: 'dateFormat',
    label: 'Date Format',
    options: ['DD-MM-YYYY', 'MM-DD-YYYY', 'YYYY-MM-DD'],
  },
  { name: 'timeFormat', label: 'Time Format', options: ['12-hour', '24-hour'] },
]

const passwordFields = [
  { name: 'currentPassword', label: 'Current Password', placeholder: 'Enter current password' },
  { name: 'newPassword', label: 'New Password', placeholder: 'Enter new password' },
  { name: 'confirmPassword', label: 'Confirm New Password', placeholder: 'Re-enter new password' },
]

const cardClass = 'rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-6'
const headingClass = 'mb-5 border-l-4 border-primary pl-2 text-2xl font-semibold text-slate-900 sm:text-3xl'
const titleClass = 'text-lg font-semibold text-slate-900'
const inputClass = 'h-10 w-full rounded-xl border bg-white text-sm text-slate-600 outline-none focus:border-primary read-only:bg-slate-50'
const saveClass = 'h-[38px] w-full rounded-xl bg-primary text-sm font-medium text-white shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-[190px]'

function Toggle({ checked, onClick, label, wide = false }) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={onClick}
      className={`relative h-[30px] shrink-0 rounded-full transition-colors ${
        wide ? 'w-[52px]' : 'w-12'
      } ${checked ? 'bg-primary' : 'bg-slate-200'}`}
    >
      <span
        className={`absolute top-1 h-[22px] w-[22px] rounded-full bg-white shadow-sm transition-all ${
          checked ? (wide ? 'left-[26px]' : 'left-[23px]') : 'left-1'
        }`}
      />
    </button>
  )
}

function NotificationList({ options, values, onToggle, wide = false }) {
  return options.map((option, index) => (
    <div
      key={option.name}
      className={`flex items-center justify-between gap-4 ${
        index === options.length - 1 ? '' : wide ? 'mb-4' : 'mb-5'
      }`}
    >
      <div>
        <h4 className="text-sm font-medium text-slate-900">{option.title}</h4>
        <p className="mt-1 text-sm text-slate-500">{option.description}</p>
      </div>

      <Toggle
        checked={values[option.name]}
        label={option.title}
        onClick={() => onToggle(option.name)}
        wide={wide}
      />
    </div>
  ))
}

export default function Settings() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    job: '',
  })
  const [profileImage, setProfileImage] = useState(null)
  const [savedProfilePhoto, setSavedProfilePhoto] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('success')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [passwordLoading, setPasswordLoading] = useState(false)

  const [notificationPreferences, setNotificationPreferences] = useState({
    email: true, push: true, weekly: false,
  })

  const [notificationChannels, setNotificationChannels] = useState({
    email: true, push: true, sms: false,
  })

  const [languageSettings, setLanguageSettings] = useState({
    language: 'English',
    timeZone: '(GMT+02:00) Cairo',
    dateFormat: 'DD-MM-YYYY',
    timeFormat: '12-hour',
  })

  const [activityAlerts, setActivityAlerts] = useState(defaultActivityAlerts)

  const [passwordData, setPasswordData] = useState({
    currentPassword: '', newPassword: '', confirmPassword: '',
  })

  const [showPasswords, setShowPasswords] = useState({
    currentPassword: false, newPassword: false, confirmPassword: false,
  })

  useEffect(() => {
    let active = true

    async function loadSettings() {
      try {
        const [profile, preferences] = await Promise.all([
          getSettingsProfile(),
          getSettingsPreferences(),
        ])

        if (!active) return

        setFormData({
          name: profile.name,
          email: profile.email,
          phone: profile.phone,
          job: profile.job,
        })
        setProfileImage(profile.photo)
        setSavedProfilePhoto(profile.photo)

        if (preferences) {
          setNotificationPreferences((current) => ({
            ...current,
            ...preferences.notificationPreferences,
          }))
          setNotificationChannels((current) => ({
            ...current,
            ...preferences.notificationChannels,
          }))
          setLanguageSettings((current) => ({
            ...current,
            ...preferences.languageSettings,
          }))
          setActivityAlerts((current) => ({
            ...current,
            ...preferences.activityAlerts,
          }))
        }
      } catch (error) {
        console.error('Settings loading error:', error)
        if (active) {
          setMessage(error.message || 'Could not load settings. Please refresh the page.')
          setMessageType('error')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadSettings()
    return () => {
      active = false
    }
  }, [])

  const showMessage = (text, type = 'success') => {
    setMessage(text)
    setMessageType(type)
  }

  const initials = formData.name.trim().split(/\s+/)
    .filter(Boolean).slice(0, 2)
    .map(word => word[0].toUpperCase()).join('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
    setMessage('')
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    e.target.value = ''

    if (!file.type.startsWith('image/')) {
      showMessage('Please select a valid image.', 'error')
      return
    }

    if (file.size > 1024 * 1024) {
      showMessage('Image size must be less than 1 MB.', 'error')
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      setSelectedImage(file)
      setProfileImage(reader.result)
      setMessage('')
    }

    reader.onerror = () => {
      showMessage('Could not read the image. Please try again.', 'error')
    }

    reader.readAsDataURL(file)
  }

  const handleCancel = async () => {
    try {
      setSaving(true)
      const profile = await getSettingsProfile()
      setFormData({
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        job: profile.job,
      })
      setProfileImage(profile.photo)
      setSavedProfilePhoto(profile.photo)
      setSelectedImage(null)
      setErrors({})
      setMessage('')
    } catch (error) {
      console.error('Profile reload error:', error)
      showMessage('Could not reload your profile.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleSave = async () => {
    const newErrors = {}
    const name = formData.name.trim()
    const email = formData.email.trim()

    if (!name) newErrors.name = 'Full name is required.'

    if (!email) {
      newErrors.email = 'Email address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length) {
      setMessage('')
      return
    }

    setSaving(true)
    setMessage('')
    try {
      let photo = profileImage
      if (selectedImage) photo = await uploadProfilePhoto(selectedImage)
      if (savedProfilePhoto && !photo) await removeProfilePhoto()

      await saveSettingsProfile({
        ...formData,
        name,
        photo,
      })

      setFormData((current) => ({ ...current, name, email }))
      setProfileImage(photo)
      setSavedProfilePhoto(photo)
      setSelectedImage(null)
      showMessage('Profile saved successfully!')
    } catch (error) {
      console.error('Profile save error:', error)
      showMessage(error.message || 'Could not save your changes. Please try again.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleToggle = async (name, values, setter, key) => {
    const updated = { ...values, [name]: !values[name] }

    setter(updated)
    const preferences = {
      notificationPreferences: key === 'notificationPreferences' ? updated : notificationPreferences,
      notificationChannels: key === 'notificationChannels' ? updated : notificationChannels,
      languageSettings,
      activityAlerts: key === 'activityAlerts' ? updated : activityAlerts,
    }

    try {
      await saveSettingsPreferences(preferences)
    } catch (error) {
      console.error('Preference save error:', error)
      setter(values)
      showMessage('Could not save this preference.', 'error')
    }
  }

  const handleLanguageChange = async (name, value) => {
    const previous = languageSettings
    const updated = { ...previous, [name]: value }
    setLanguageSettings(updated)

    try {
      await saveSettingsPreferences({
        notificationPreferences,
        notificationChannels,
        languageSettings: updated,
        activityAlerts,
      })
    } catch (error) {
      console.error('Language settings save error:', error)
      setLanguageSettings(previous)
      showMessage('Could not save language settings.', 'error')
    }
  }

  const handlePasswordChange = async () => {
    const { currentPassword, newPassword, confirmPassword } = passwordData

    if (!currentPassword || !newPassword || !confirmPassword) {
      showMessage('Please fill in all password fields.', 'error')
      return
    }
    if (newPassword.length < 8) {
      showMessage('New password must be at least 8 characters.', 'error')
      return
    }
    if (newPassword !== confirmPassword) {
      showMessage('New passwords do not match.', 'error')
      return
    }
    if (currentPassword === newPassword) {
      showMessage('New password must be different from current password.', 'error')
      return
    }

    setPasswordLoading(true)
    try {
      await changeUserPassword(currentPassword, newPassword)
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      showMessage('Password updated successfully!')
    } catch (error) {
      console.error('Password update error:', error)
      showMessage(error.message || 'Could not update your password.', 'error')
    } finally {
      setPasswordLoading(false)
    }
  }

  const renderPassword = (field) => (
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
          onChange={e => setPasswordData(prev => ({
            ...prev, [field.name]: e.target.value,
          }))}
          placeholder={field.placeholder}
          autoComplete={field.name === 'currentPassword' ? 'current-password' : 'new-password'}
          className="h-11 w-full rounded-xl border border-line bg-white pl-10 pr-11 text-sm text-slate-700 outline-none focus:border-primary"
        />

        <button
          type="button"
          aria-label={showPasswords[field.name] ? 'Hide password' : 'Show password'}
          onClick={() => setShowPasswords(prev => ({
            ...prev, [field.name]: !prev[field.name],
          }))}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
        >
          {showPasswords[field.name] ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  )

  return (
    <>
      <Header
        title="Settings"
        subtitle="Manage your account and application preferences"
      />

      {loading && (
        <p className="mb-4 text-sm text-slate-500">Loading your settings...</p>
      )}

      <h2 className={headingClass}>Profile</h2>

      <section className={cardClass}>
        <div className="mb-5">
          <h3 className="text-base font-semibold text-slate-900">
            Profile Information
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Update your personal details and photo
          </p>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-4">
          <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-600 text-lg font-semibold text-white">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="h-full w-full object-cover" />
            ) : initials || '?'}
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
                onClick={() => {
                  setProfileImage(null)
                  setSelectedImage(null)
                  setMessage('')
                }}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-red-500 transition-all duration-200 hover:bg-red-50 active:scale-95"
              >
                <X size={16} />
                Remove
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2">
          {profileFields.map(({ name, label, type, icon: Icon }) => (
            <div key={name}>
              <label className="mb-1 block text-sm text-slate-700">{label}</label>

              <div className="relative">
                {Icon && (
                  <Icon size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                )}

                <input
                  type={type}
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  readOnly={name === 'email'}
                  className={`${inputClass} ${Icon ? 'pl-10 pr-3' : 'px-3'} ${
                    errors[name] ? 'border-red-500' : 'border-line'
                  }`}
                />
              </div>

              {errors[name] && (
                <p className="mt-1 text-xs text-red-500">{errors[name]}</p>
              )}
            </div>
          ))}
        </div>

        {message && (
          <p className={`mt-4 text-sm ${
            messageType === 'success' ? 'text-green-600' : 'text-red-500'
          }`}>
            {message}
          </p>
        )}

        <div className="mt-6 flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleCancel}
            disabled={saving || loading}
            className="h-[38px] w-full rounded-xl border border-line bg-white text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary hover:bg-blue-50 hover:text-primary hover:shadow-md active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-[117px]"
          >
            Cancel
          </button>

          <button type="button" onClick={handleSave} disabled={saving || loading} className={saveClass}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </section>

      <h2 className={`${headingClass} mt-8`}>Notification</h2>

      <section className={cardClass}>
        <h3 className={`${titleClass} mb-6`}>Notification Preferences</h3>

        <NotificationList
          options={notificationOptions}
          values={notificationPreferences}
          onToggle={name => handleToggle(
            name, notificationPreferences, setNotificationPreferences, 'notificationPreferences'
          )}
        />
      </section>

      <section className={`${cardClass} mt-6`}>
        <h3 className={titleClass}>Notification Channels</h3>
        <p className="mb-6 mt-1 text-sm text-slate-500">
          Choose how you want to be notified
        </p>

        <NotificationList
          options={channelOptions}
          values={notificationChannels}
          onToggle={name => handleToggle(
            name, notificationChannels, setNotificationChannels, 'notificationChannels'
          )}
          wide
        />
      </section>

      <section className={`${cardClass} mt-6`}>
        <h3 className={titleClass}>Language & Region</h3>
        <p className="mb-6 mt-1 text-sm text-slate-500">
          Set your language, time zone and formats
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {languageFields.map(field => (
            <div key={field.name}>
              <label className="mb-2 block text-sm text-slate-500">
                {field.label}
              </label>

              <select
                value={languageSettings[field.name]}
                onChange={e => handleLanguageChange(field.name, e.target.value)}
                className="h-[46px] w-full rounded-xl border border-line bg-white px-3 text-sm text-slate-700 outline-none focus:border-primary"
              >
                {field.options.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </section>

      <h2 className={`${headingClass} mt-8`}>Security</h2>

      <section className={cardClass}>
        <h3 className={titleClass}>Activity Alerts</h3>
        <p className="mb-5 mt-1 text-sm text-slate-500">
          Pick the events you want to hear about
        </p>

        {activityOptions.map((alert, index) => (
          <div
            key={alert.name}
            className={`flex items-center justify-between gap-4 py-3 ${
              index !== activityOptions.length - 1 ? 'border-b border-line' : ''
            }`}
          >
            <span className="text-sm font-medium text-slate-900">{alert.label}</span>

            <Toggle
              checked={activityAlerts[alert.name]}
              label={alert.label}
              onClick={() => handleToggle(
                alert.name, activityAlerts, setActivityAlerts, 'activityAlerts'
              )}
            />
          </div>
        ))}
      </section>

      <section className={`${cardClass} mt-6`}>
        <h3 className={titleClass}>Change Password</h3>
        <p className="mb-6 mt-1 text-sm text-slate-500">
          Keep your account safe with a strong password
        </p>

        <div className="mb-5">
          {renderPassword(passwordFields[0])}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {passwordFields.slice(1).map(renderPassword)}
        </div>

        <p className="mt-2 text-xs text-slate-500">
          Use at least 8 characters, including numbers and symbols.
        </p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handlePasswordChange}
            disabled={passwordLoading}
            className={saveClass}
          >
            {passwordLoading ? 'Updating...' : 'Update Password'}
          </button>
        </div>
      </section>
    </>
  )
}
