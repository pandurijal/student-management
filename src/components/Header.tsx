function Header() {
    const headerStyle = {
        background: "linear-gradient(135deg, #4a148c 0%, #7b1fa2 100%)",
        color: "white",
        padding: "1.5rem 2rem",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "sticky" as const,
        top: 0,
        zIndex: 50,
    };

    const titleStyle = {
        fontSize: "clamp(1.5rem, 4vw, 2rem)",
        fontWeight: 700,
        margin: 0,
        letterSpacing: "0.5px",
        textShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
    };

    return (
        <header style={headerStyle}>
            <h1 style={titleStyle}>Student Management System | Universitas Amikom Yogyakarta</h1>
        </header>
    );
}

export default Header;
