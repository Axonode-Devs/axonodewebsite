import { library, config } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faEnvelope as faRegularEnvelope,
  faIdCard,
  faCircleXmark,
  faLightbulb as faRegularLightbulb,
} from '@fortawesome/free-regular-svg-icons'
import {
  faCoffee,
  faChevronRight,
  faGear,
  faCode,
  faBrush,
  faPeopleGroup,
  faLightbulb,
  faXmark,
  faUsers,
  faUserCheck,
  faRocket,
  faChevronDown,
  faCheck,
  faCircleNotch,
  faCircleExclamation,
  faEnvelope,
  faUser,
  faPhone,
  faArrowRight,
  faBolt,
  faStar,
  faBars,
  faPaperPlane,
  faLaptopCode,
  faTriangleExclamation,
  faLink,
} from '@fortawesome/free-solid-svg-icons'
import { faGithub, faInstagram, faXTwitter, faWhatsapp } from '@fortawesome/free-brands-svg-icons'

config.autoAddCss = false

library.add(
  faRegularEnvelope,
  faRegularLightbulb,
  faLightbulb,
  faIdCard,
  faCoffee,
  faChevronRight,
  faGithub,
  faInstagram,
  faXTwitter,
  faWhatsapp,
  faLink,
  faGear,
  faCode,
  faBrush,
  faPeopleGroup,
  faXmark,
  faBars,
  faUsers,
  faUserCheck,
  faRocket,
  faChevronDown,
  faCheck,
  faCircleNotch,
  faCircleExclamation,
  faEnvelope,
  faUser,
  faPhone,
  faArrowRight,
  faLaptopCode,
  faPaperPlane,
  faTriangleExclamation,
  faCircleXmark,
  faBolt,
  faStar,
)

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('font-awesome-icon', FontAwesomeIcon)
})
