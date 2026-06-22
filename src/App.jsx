import { useState } from 'react'
import LoginScreen from './screens/LoginScreen'
import RegisterScreen from './screens/RegisterScreen'
import HomeScreen from './screens/HomeScreen'
import DateScreen from './screens/DateScreen'
import TimeScreen from './screens/TimeScreen'
import CourtsScreen from './screens/CourtsScreen'
import CourtDetailScreen from './screens/CourtDetailScreen'
import PaymentScreen from './screens/PaymentScreen'
import ConfirmScreen from './screens/ConfirmScreen'
import BookingsScreen from './screens/BookingsScreen'
import { generateBookingCode } from './utils/format'

const SCREEN_LABELS = {
  login: 'Pantalla de inicio de sesión',
  register: 'Pantalla de registro',
  home: 'Pantalla principal',
  date: 'Paso 1 de 3: elegí la fecha',
  time: 'Paso 2 de 3: elegí el horario',
  courts: 'Paso 3 de 3: elegí tu cancha',
  'court-detail': 'Detalle de la cancha seleccionada',
  payment: 'Pantalla de pago seguro',
  confirm: 'Reserva confirmada exitosamente',
  bookings: 'Mis reservas',
}

export default function App() {
  const [screen, setScreen] = useState('login')
  const [announcement, setAnnouncement] = useState('')
  const [user, setUser] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedCourt, setSelectedCourt] = useState(null)
  const [bookings, setBookings] = useState([])
  const [lastBooking, setLastBooking] = useState(null)

  const go = (s) => {
    window.scrollTo({ top: 0 })
    setScreen(s)
    setAnnouncement(SCREEN_LABELS[s] || '')
  }

  const handleLogin = (userData) => {
    setUser(userData)
    go('home')
  }

  const handleLogout = () => {
    setUser(null)
    setSelectedDate('')
    setSelectedTime('')
    setSelectedCourt(null)
    go('login')
  }

  const startNewBooking = () => {
    setSelectedDate('')
    setSelectedTime('')
    setSelectedCourt(null)
    go('date')
  }

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId))
  }

  const handlePay = (payment) => {
    const booking = {
      id: Date.now(),
      court: selectedCourt,
      date: selectedDate,
      time: selectedTime,
      code: generateBookingCode(selectedCourt.id),
      payment,
    }
    setLastBooking(booking)
    setBookings((prev) => [booking, ...prev])
    go('confirm')
  }

  const nav = {
    onHome: () => go('home'),
    onBookings: () => go('bookings'),
    onNewBooking: startNewBooking,
    onLogout: handleLogout,
    user,
  }

  const screens = {
    login: (
      <LoginScreen
        onLogin={handleLogin}
        onRegister={() => go('register')}
      />
    ),
    register: (
      <RegisterScreen
        onRegister={handleLogin}
        onBack={() => go('login')}
      />
    ),
    home: (
      <HomeScreen
        user={user}
        onNewBooking={startNewBooking}
        onBookings={() => go('bookings')}
        onLogout={handleLogout}
      />
    ),
    date: (
      <DateScreen
        nav={nav}
        selectedDate={selectedDate}
        onDateSelect={(d) => { setSelectedDate(d); go('time') }}
        back={() => go('home')}
      />
    ),
    time: (
      <TimeScreen
        nav={nav}
        selectedDate={selectedDate}
        selectedTime={selectedTime}
        onTimeSelect={(t) => { setSelectedTime(t); go('courts') }}
        back={() => go('date')}
      />
    ),
    courts: (
      <CourtsScreen
        nav={nav}
        date={selectedDate}
        time={selectedTime}
        onSelectCourt={(c) => { setSelectedCourt(c); go('court-detail') }}
        back={() => go('time')}
      />
    ),
    'court-detail': (
      <CourtDetailScreen
        nav={nav}
        court={selectedCourt}
        date={selectedDate}
        time={selectedTime}
        onContinue={() => go('payment')}
        back={() => go('courts')}
      />
    ),
    payment: (
      <PaymentScreen
        nav={nav}
        court={selectedCourt}
        date={selectedDate}
        time={selectedTime}
        onPay={handlePay}
        back={() => go('court-detail')}
      />
    ),
    confirm: (
      <ConfirmScreen
        nav={nav}
        booking={lastBooking}
        onViewBookings={() => go('bookings')}
        onNewBooking={startNewBooking}
      />
    ),
    bookings: (
      <BookingsScreen
        nav={nav}
        bookings={bookings}
        onNewBooking={startNewBooking}
        onCancelBooking={handleCancelBooking}
        back={() => go('home')}
      />
    ),
  }

  return (
    <>
      {/* Anunciador de cambio de pantalla para lectores de pantalla (Narrator) */}
      <div
        role="status"
        aria-live="assertive"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </div>
      {screens[screen]}
    </>
  )
}
