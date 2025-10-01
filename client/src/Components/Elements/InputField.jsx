import React, {useEffect, useState, useRef} from 'react'

export default function InputField( {type = 'text', pattern, label, name, form}) {
    const [formData, setFormData] = form
    const [focus, setFocus] = useState('');

    const handleField = (e) => {
        if(typeof formData === 'object') {
            setFormData({
                ...formData,
                [e.target.name]: e.target.value,
            })
        } else if(typeof formData === 'string') {
            setFormData(e.target.value.toString())
        }
    }

    return (
        <div className='my-2 relative'>
            <label
                className={`inline-block w-fit indent-6 absolute 
                ${(focus == name) || formData[name]?.toString().length ? "text-xs top-[10%]" : "top-[50%] translate-y-[-30%]"}`}
                htmlFor={name}
            >
                {label}
            </label>
            <input
                onFocus={() => {
                    setFocus(name)
                    console.log(focus)
                }}
                onBlur={() => {setFocus('')}}
                onChange={handleField}
                className="w-full p-2 px-4 pt-5 mt-[2px] bg-[#faf8ff] rounded-xl 
                focus:outline-none focus:ring-2 focus:ring-[#FF8614]"
                type={type}
                pattern={pattern}
                id={`${name}Delivery`}
                name={name}
                value={formData[name]}
            />
        </div>
    )
    
}