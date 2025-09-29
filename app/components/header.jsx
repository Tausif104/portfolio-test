import SelectCategory from './category-select'
import { getAllCategory } from '../actions/category.action'
import Link from 'next/link'

const Header = async () => {
  const categories = await getAllCategory()
  return (
    <div className='container mx-auto flex justify-between items-center'>
      <h1>
        <Link href='/'>Portfolio</Link>
      </h1>
      <SelectCategory categories={categories} />
    </div>
  )
}

export default Header
