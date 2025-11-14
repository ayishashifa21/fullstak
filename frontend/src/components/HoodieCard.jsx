import React from 'react'

export default function HoodieCard({item}){
  function addToBag(){
    const bag = JSON.parse(localStorage.getItem('bag')||'[]')
    bag.push(item)
    localStorage.setItem('bag', JSON.stringify(bag))
    alert('Added to bag')
  }
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-lg transition">
      <img src={item.img} alt={item.name} className="w-full h-56 object-cover rounded mb-3"/>
      <h3 className="font-semibold text-lg">{item.name}</h3>
      <p className="text-sm text-gray-500">{item.desc}</p>
      <div className="mt-4 flex justify-between items-center">
        <a href="/customize" className="text-black font-medium">Customize</a>
        <div>
          <button onClick={addToBag} className="px-3 py-1 border rounded">Add to Bag</button>
        </div>
      </div>
    </div>
  )
}
