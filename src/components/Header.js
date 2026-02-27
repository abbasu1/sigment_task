function Header() {
    return nav({ class: "header-nav" },
        a({ href: "/about" }, "About"),
        a({ href: "/articles" }, "Articles")
    );
}
export default Header;