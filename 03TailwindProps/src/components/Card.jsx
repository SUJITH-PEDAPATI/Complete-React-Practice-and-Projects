import React from 'react'

function Card({username = 'HC'},props) {
    //console.log(props);
  return (
    <div>
        {/* <img src="https://static-asset.inc42.com/person/hiteshchoudhary.png" alt="" />
        <h1 className='text-2xl bg-green-600 p-3 rounded'>
            Card for photos
        </h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure fugit assumenda molestias labore similique porro, aliquid maiores ducimus cum odit, doloribus eveniet. Temporibus perspiciatis consequuntur quia quaerat eum quis aliquam, cumque voluptatibus, ducimus itaque sapiente? Magnam!</p> */}
        <div class="flex flex-col items-center gap-6 p-7 md:flex-row rounded-2xl">
        <div>
            <img class="size-48 shadow-xl rounded-md" alt="" src="https://static-asset.inc42.com/person/hiteshchoudhary.png" />
        </div>
        <div class="flex items-center md:items-start">
            <span class="flex gap-2 font-medium text-gray-600 dark:text-gray-400"></span>
            <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestias magnam consequuntur omnis, illum, tempora minima unde soluta et harum, ut ipsa consequatur! Reiciendis, corrupti obcaecati velit quaerat numquam tempore perspiciatis, doloribus laboriosam magni vero et. </span>
        </div>
        <div>
            <h1>{props.username}</h1>
        </div>
    </div>
    </div>
  )
}

export default Card