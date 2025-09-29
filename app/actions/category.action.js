'use server'

export const getAllCategory = async () => {
  const url = process.env.API_URL + '/categories'
  const response = await fetch(url)
  const categories = await response.json()
  return categories
}
