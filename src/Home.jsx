import React from 'react'
import useFetch from './hook/useFetch'
const Home = () => {
    
    const { data, loading, error } = useFetch('todos')
      console.log(data.todo)
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">All Products</h1>
      <ul className="grid grid-cols-2 gap-4">
        {data.todos.map((product) => (
          <li key={product.id} className="border p-2 rounded">
            <p className="font-semibold">{product.title}</p>
            <p className="text-sm text-gray-600">{product.category}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Home
