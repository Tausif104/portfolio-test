import { getSinglePortfolio } from '@/app/actions/portfolio.action'

const SinglePortfolio = async ({ params }) => {
  const { id } = await params

  const data = await getSinglePortfolio(id)

  console.log(data.gallery_images)

  return (
    <div>
      <h1>{data.title}</h1>
      <div>
        {data.gallery_images.map((image) => (
          <img src={image} key={image} alt='' />
        ))}
      </div>
    </div>
  )
}

export default SinglePortfolio
