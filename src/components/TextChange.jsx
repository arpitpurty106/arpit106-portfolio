import React from 'react'
import { useState, useEffect } from 'react'

const TextChange = () => {

    const text = "Hi, I'm Arpit.";

    const [currentText, setCurrentText] = useState("");
    const [endvalue, setEndValue] = useState(0);

    useEffect(() => {

        const interval = setInterval(() => {

            setCurrentText(text.substring(0, endvalue));

            setEndValue((prev) => prev + 1);
            
            if (endvalue > text.length) {
                clearInterval(interval);
            }

        }, 100);

        return () => clearInterval(interval);

    }, [endvalue]);

    return (
        <div className='transition ease duration-300 text-3xl md:text-6xl font-bold text-white'>
            {currentText}
            <span className='animate-pulse text-yellow-300'>|</span>
        </div>
    )
}

export default TextChange