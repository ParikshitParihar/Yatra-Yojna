import React, { use, useEffect, useState } from 'react'
import GooglePlacesAutocomplete from 'react-google-places-autocomplete';
// import Search from '../components/ui/Search';
import { Input } from "@/components/ui/input"
import { SelectBudgetOptions, SelectTravelersList } from '../constants/options';
import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner";  


const CreateTrip = () => {
  const [place, setPlace] = useState();

  const [formdata,setformdata] = useState([]);

  const handleInputchange=(name,value)=>{

    // if(name=='noOfDays'&&value>15){
    //   console.log("Please enter Trip days less than 15")
    //   return;
    // }

    setformdata({
      ...formdata,
      [name]:value
    })
  }

  useEffect(()=>{
    console.log(formdata);
  },[formdata])

  const onGenerateTrip=()=>{
    if(formdata?.noOfDays>15 && !formdata?.location || !formdata?.budget || !formdata?.traveler){
      toast.error("Please fill all the details.");
      return;
    }
    console.log(formdata);
    // toast.success("Trip generated successfully 🎉");
  }

  return (
    <div className='sm:px-10 md:px-32 lg:px-56 xl:px-72 px-5 mt-10'>
      <h2 className='font-bold text-3xl'>Tell us your travel preferences..</h2>
      <p className='mt-3 text-gray-500 text-xl'>Just provide some basic information,and our trip planner will generate a customized itinerary based on your preferences.</p>

      <div className='mt-20 flex flex-col gap-10'>
        <div>
          <h2 className='text-xl my-3 font-medium'>What is destination choice</h2>
          <GooglePlacesAutocomplete
            apiKey={import.meta.env.VITE_GOOGLE_PLACE_API_KEY}
            selectProps={{
              place,
              onChange: (v) => {
                setPlace(v);
                handleInputchange('location',v);
              }
            }}
          />
        </div>

        {/* input for days */}
        <div>
          <h2 className='text-xl my-3 font-medium'>How many days are you planning your trip?</h2>
          <Input placeholder={"Ex.3"} type="number"
          onChange={(e)=>handleInputchange('noOfDays',e.target.value)}
          />
        </div>
      </div>

      {/* budget */}
      <div>
        <h2 className='text-xl my-3 font-medium'>What is your budget?</h2>
        <div className='grid grid-cols-3 gap-5 mt-5'>
          {SelectBudgetOptions.map((item, idx) => (
            <div key={idx} 
            onClick={()=>handleInputchange('budget',item.title)}
            className={`p-4 border cursor-pointer 
            rounded-lg hover:shadow-2xl
            ${formdata?.budget==item.title&&'shadow-lg border-black'}
            `}>
              <h2 className='text-3xl'>{item.icon}</h2>
              <h2 className='font-bold text-lg'>{item.title}</h2>
              <h2 className='text-sm text-gray-500'>{item.desc}</h2>
            </div>
          ))}
        </div>
      </div>

      {/* no of people */}
      <div>
        <h2 className='text-xl my-3 font-medium'> Who do you plan on traveling with?</h2>
        <div className='grid grid-cols-3 gap-5 mt-5'>
          {SelectTravelersList.map((item, idx) => (
            <div key={idx} 
            onClick={()=>handleInputchange('traveler',item.people)}
            className={`p-4 border 
            cursor-pointer rounded-lg hover:shadow-2xl
            ${formdata?.traveler==item.people&&'shadow-lg border-black'}
            `}>
              <h2 className='text-3xl'>{item.icon}</h2>
              <h2 className='font-bold text-lg'>{item.title}</h2>
              <h2 className='text-sm text-gray-500'>{item.desc}</h2>
            </div>
          ))}
        </div>
      </div>
      

      {/* button */}
      <div className='my-10 justify-end flex'>
          <Button onClick={onGenerateTrip}>Generate Trip</Button>
      </div>
      
    </div>


  )
}

export default CreateTrip