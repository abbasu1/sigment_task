
function Footer() {
   return div({ class: "footer" },
      p(`© ${new Date().getFullYear()} Mini Articles Website. Powered by Sigment.`)
   );
}

export default Footer;