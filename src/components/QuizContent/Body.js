import React from 'react'
import QuestionPanel from './QuestionPanel'

export default function Body({setIsResultVisible}) {
    
    return (
        <section>
            <QuestionPanel setIsResultVisible = {setIsResultVisible}/>
        </section>
    )
}
