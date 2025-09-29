import Link from 'next/link'
import { getAllPortfolios } from './actions/portfolio.action'

const HomePage = async () => {
  const data = await getAllPortfolios()

  return (
    <>
      <div className='grid grid-cols-4'>
        {data.map((post) => (
          <div key={post.id}>
            <Link href={`/portfolios/${post.id}`}>{post.title}</Link>
            <img src={post.featured_image} alt='' />
          </div>
        ))}
      </div>
    </>
  )
}

export default HomePage
