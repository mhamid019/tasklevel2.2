import Link from "next/link";

const MenuBar = ()=> {
    return(
        <>
            <div className="navbar">
                <Link href="/" className="logo">Logo</Link>
                <Link className="link" href="/">Home</Link>
                <Link className="link" href="/input">Input</Link>
                <Link className="link" href="/show">Show</Link>
            </div>
        </>

    );
}

export default MenuBar;