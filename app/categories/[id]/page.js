import { getCatPortfolios } from '../../actions/portfolio.action'

const PostByCategories = async ({ params }) => {
  const { id } = await params

  const catItems = await getCatPortfolios(id)
  return (
    <>
      <div className='grid grid-cols-4'>
        {catItems.map((post) => (
          <div key={post.id}>
            <a href={post.featured_image}>{post.title}</a>
            <img src={post.featured_image} alt='' />
          </div>
        ))}
      </div>
    </>
  )
}

export default PostByCategories
