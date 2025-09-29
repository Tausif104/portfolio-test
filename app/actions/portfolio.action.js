'use server'

export const getAllPortfolios = async () => {
  const url = `${process.env.API_URL}/posts`

  const response = await fetch(url)
  const data = await response.json()

  return data
}

export const getSinglePortfolio = async (id) => {
  const url = `${process.env.API_URL}/posts/${id}`

  const response = await fetch(url)
  const data = await response.json()

  return data
}

export const getCatPortfolios = async (catID) => {
  const url = `${process.env.API_URL}/posts/category/${catID}`

  const response = await fetch(url)
  const catItems = await response.json()

  return catItems
}
