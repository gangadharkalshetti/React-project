
import { useState, useCallback, useEffect, useRef } from 'react'

const PassGen = () => {

    const [length, setLength] = useState(8)
    const [numAllowed, setNumAllowed] = useState(false)
    const [charAlllowed, setCharAllowed] = useState(false)
    const [password, setPassword] = useState("")

    const passwordGenerator = useCallback(() => {

        let pass = ""
        let str = "ABCDEFGHIJKLMNOPQURSTUVWXYZabcdefghijklnopqrstuvwxyz"
        if (numAllowed) str += "1234567890"
        if (charAlllowed) str += "@#$%&(){}[]|\/"

        for (let i = 1; i <= length; i++) {
            let char = Math.floor(Math.random() * str.length + 1)      
            pass += str.charAt(char)

         }
        setPassword(pass)

    }, [length, numAllowed, charAlllowed, setPassword])

    useEffect(() => {
        passwordGenerator()
    }, [length, numAllowed, charAlllowed,passwordGenerator])

    const passwordRef = useRef(null) 

    const Copytoclipbord = useCallback( () => {
        passwordRef.current?.select() 
        window.navigator.clipboard.writeText(password)
    }, [password])

    return (
        <div>
            <div className='h-40 w-150 mx-80 bg-gray-800 mt-50 rounded-2xl'>
                <h1 className="text-white text-4xl font-semibold text-center">PasswordGenerator</h1>
                <div >
                    <input 
                    type="text"
                    value={password}
                    placeholder="password"
                    ref={passwordRef}
                    readOnly
                    className="outline-none bg-white m-4 w-100 rounded-2xl p-2"
                     />

                     <button
                     className="bg-yellow-200 w-30 h-9 rounded-2xl"
                     onClick={Copytoclipbord}
                     >COPY</button>
                     <div>
                    <input 
                    type="range" 
                    className="m-2 cursor-pointer"
                    min={6}
                    max={50}
                    value={length}
                    onChange={(e) => {setLength(e.target.value)}}
                    />
                    <label
                    className="text-white"
                    > Length : {length}</label>

                    <input 
                    type="checkbox"
                    defaultChecked={numAllowed}
                    id="numberinput"
                    className="ml-8"
                    onClick={() => {
                        setNumAllowed((prev) => !prev);
                    }}
                     />
                     <label htmlFor="numberinput" className="text-white m-2">Number</label>
                     
                    <input 
                    type="checkbox"
                    defaultChecked={charAlllowed}
                    id="charinput"
                    className="ml-8"
                    onClick={() => {
                        setCharAllowed((prev) =>
                             !prev);
                    }}
                     />
                     <label htmlFor="numberinput" className="text-white m-2">Char</label>
                </div>
                </div>
                
            </div>
        </div>
    )
}

export default PassGen
