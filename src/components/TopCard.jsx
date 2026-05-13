import { Chip } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const TopCard = ({photo}) => {
   
    return (
        <div>
            <div className="card bg-base-100 shadow-sm text-black">
  <figure className='relative w-full aspect-square'>
    <Image
     src={photo.imageUrl}
     fill
     sizes='sizes="(max-width: 768px) 100vw, 33vw"'
     className='rounded object-cover'
    //   width={300}
    //   height={200}
      alt="Shoes"
    >

    </Image>
    <Chip className='absolute right-2 top-2'>
        {photo.category}</Chip>
      
  </figure>
  <div className="card-body">
    <h2 className="card-title">{photo.title}</h2>
    <p>{photo.prompt}</p>
   
     <h2 className="card-title">{photo.category}</h2>
     <h2 className="card-title">{photo.likes}</h2>
    
  </div>
  <div>
   <Link href={`/all-photos/${photo.id}`}>
    <button className='btn btn-ghost w-full bg-blue-800  text-white'>details</button>
   </Link>
  </div>
</div>
            
        </div>
    );
};

export default TopCard;