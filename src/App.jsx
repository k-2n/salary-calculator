import { useState } from 'react'

function App() {
  const [baseSalary, setBaseSalary] = useState(500) // Per day
  const [overtimePay, setOvertimePay] = useState(50) // Per hour
  const [standardWorkingHours, setStandardWorkingHours] = useState(9.5)
  const [breakHours, setBreakHours] = useState(1)

  const [timeIn, setTimeIn] = useState('07:00')
  const [timeOut, setTimeOut] = useState('17:30')

  function handleTimeInChange(e) {
    setTimeIn(e.target.value)
  }

  function handleTimeOutChange(e) {
    setTimeOut(e.target.value)
  }

  const numberOfHoursRendered = () => {
    const timeInDate = new Date('1970-01-01T' + timeIn)
    const timeOutDate = new Date('1970-01-01T' + timeOut)

    const diff = (timeOutDate - timeInDate) / 1000 / 60 / 60
    
    const hoursRendered = diff - breakHours

    return hoursRendered
  }

  const hasOvertime = () => numberOfHoursRendered() > standardWorkingHours
  const overtimeHours = () => hasOvertime() ? numberOfHoursRendered() - standardWorkingHours : 0
  const overTimePay = () => overtimeHours() * overtimePay
  const totalSalary = () => (baseSalary) * ((numberOfHoursRendered() - overtimeHours()) / standardWorkingHours) + overTimePay()

  return (
    <>
      <section className="p-4">
        <h1 className='text-3xl font-bold text-center'>Salary Calculator</h1>
      </section>

      <main className="container mx-auto p-4 px-6">
        <section>
          <form className='flex flex-col gap-2'>
            {/* Salary Details */}
            <div className='grid grid-cols-2 gap-4'>
              <label>
                <span className='text-sm'>Base salary (per day)</span>
                <input type="number" className="mt-1 w-full" value={baseSalary} onChange={(e) => setBaseSalary(e.target.value)} />
              </label>
              <label>
                <span className='text-sm'>Overtime pay (per hour)</span>
                <input type="number" className="mt-1 w-full" value={overtimePay} onChange={(e) => setOvertimePay(e.target.value)} />
              </label>
            </div>

            {/* Time Details */}
            <div className='grid grid-cols-2 gap-4'>
              <label>
                <span className='text-sm'>Standard working hours</span>
                <input type="number" className='mt-1 w-full' value={standardWorkingHours} onChange={(e) => setStandardWorkingHours(e.target.value)} />
              </label>
              <label>
                <span className='text-sm'>Break hours</span>
                <input type="number" className='mt-1 w-full' value={breakHours} onChange={(e) => setBreakHours(e.target.value)} />
              </label>
              <label>
                <span className='text-sm'>Time-in</span>
                <input type="time" className='mt-1 w-full' value={timeIn} onChange={handleTimeInChange} />
              </label>
              <label>
                <span className='text-sm'>Time-out</span>
                <input type="time" className='mt-1 w-full' value={timeOut} onChange={handleTimeOutChange} />
              </label>
            </div>

          </form>
        </section>

        <hr className='my-4' />

        <section>
          <h2 className='text-xl font-semibold text-center mb-3'>Salary Breakdown</h2>

          <p>Hours rendered: {numberOfHoursRendered()}</p>
          <p>Has overtime: {hasOvertime() ? 'Yes' : 'No'}</p>

          {hasOvertime() && (
            <>
              <p>Overtime hours: {overtimeHours()}</p>
              <p>Overtime pay: ₱{overTimePay()}</p>
            </>
          )}
          
          <p className='mt-4 text-xl font-semibold'>Overall Salary: ₱{totalSalary()}</p>
        </section>

      </main>
    </>
  )
}

export default App
