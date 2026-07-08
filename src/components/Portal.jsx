import ReactDOM from 'react-dom'

export default function Portal(){
    return(
        ReactDOM.createPortal(
            <>
            <h2>this is a portal</h2>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Maiores, aliquid.</p>

            </>,document.getElementsByClassName("another-root")[0]
        )
    )
}