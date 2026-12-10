import 'flowbite'

import './product_carasol.css';
import { contactForm } from './contact-form.js'
import { navbar } from './navbar.js'

contactForm()
navbar()


// keeps the copyright year in the footer current
document.getElementById('footer-year').textContent = new Date().getFullYear()
