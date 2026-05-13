import { Chip } from '@heroui/react';
import { fetchSegmentPrefetchesUsingDynamicRequest } from 'next/dist/client/components/segment-cache/cache';
import Image from 'next/image';
import React from 'react';

const PhotoDetailspage =async ({params}) => {
    const {photoId}=await params;
    const res=await fetch('http://localhost:3000/data.json')
    const photos=await res.json()
    // console.log(photos)
    const expectedphoto=photos.find(photo=>photo.id==photoId)
        console.log(expectedphoto)
    
   
    return (
        <div>
            <h1>this is details :{photoId}</h1>
             <div>
            <div className="card bg-base-100 shadow-sm text-black">
  <figure className='relative w-full aspect-square'>
    <Image
     src={expectedphoto.imageUrl}
     fill
     sizes='sizes="(max-width: 768px) 100vw, 33vw"'
     className='rounded object-cover'
    //   width={300}
    //   height={200}
      alt="Shoes"
    >

    </Image>
    <Chip className='absolute right-2 top-2'>
        {expectedphoto.category}</Chip>
      
  </figure>
  <div className="card-body">
    <h2 className="card-title">{expectedphoto.title}</h2>
    <p>{expectedphoto.prompt}</p>
   
     <h2 className="card-title">{expectedphoto.category}</h2>
     <h2 className="card-title">{expectedphoto.likes}</h2>
    
  </div>
  <div>
   {/* <Link href={`/all-photos/${photo.id}`}>
    <button className='btn btn-ghost w-full bg-blue-800  text-white'>details</button>
   </Link> */}
  </div>
</div>
            
        </div>
        </div>
    );
};

export default PhotoDetailspage;