'use client'

import { getCatPortfolios } from '../actions/portfolio.action'
import { useRouter } from 'next/navigation'

const SelectCategory = ({ categories }) => {
  const router = useRouter()

  const handleChange = (e) => {
    const catID = e.target.value
    getCatPortfolios(catID)

    if (catID) {
      router.push(`/categories/${catID}`)
    } else {
      router.push('/')
    }
  }

  return (
    <select name='cat-name' onChange={handleChange}>
      <option value=''>All</option>
      {categories.map((category) => (
        <option value={category.id} key={category.id}>
          {category.name} {category.count}
        </option>
      ))}
    </select>
  )
}

export default SelectCategory
