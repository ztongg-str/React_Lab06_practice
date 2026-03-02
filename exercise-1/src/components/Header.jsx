    // components/Header.jsx
    import './tail.css'
import pnLogo from "../assets/pn-logo.png"
    const Header = ({ batchName }) => {
    return (
        <header className="flex items-center gap-4 bg-blue-600 text-white px-6 py-4 shadow-md">
        {/* Logo */}
        <img src={pnLogo} alt="" className=" w-16 h-16 object-contain" />
        

        {/* Title and Batch Name */}
        <div>
            <h1 className="text-xl font-bold leading-tight">My Task App</h1>
            <p className="text-sm text-blue-200">Batch: {batchName}</p>
        </div>
        </header>
    );
    };

    export default Header;
