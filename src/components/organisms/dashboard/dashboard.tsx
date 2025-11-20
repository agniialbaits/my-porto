import React from 'react'

type DashboardItem = {
  title: string
  subtitle: string
}

type DashboardProps = {
  data?: DashboardItem[]
}

const defaultDashboardData: DashboardItem[] = [
  {
    title: '2+',
    subtitle: 'Years Experience',
  },
]

const Dashboard: React.FC<DashboardProps> = ({ data = defaultDashboardData }) => {
  return (
    <div className='flex flex-col md:flex-row px-6 md:px-[130px] mt-20 justify-between items-center md:items-stretch gap-y-6 border-y-2 border-[#e5e7eb]'>
      {data.map(({ title, subtitle }) => (
        <div key={title} className='flex flex-col items-center md:items-start gap-y-1 gap-x-4 py-4 text-center md:text-left'>
          <span className='text-[48px] md:text-[70px] font-bold text-gray-600'>{title}</span>
          <span className='text-gray-700 text-base md:text-lg'>{subtitle}</span>
        </div>
      ))}
    </div>
  )
}

export default Dashboard
