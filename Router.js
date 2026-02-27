import { Router} from "express"
import { addblog, Logincontroller, Register, showalldata, showMydata} from "./Controler.js"
import Auth from './middleware/Authentication.js'
const router=Router()
router.route("/registerdata").post(Register)
router.route("/loginapi").post(Logincontroller)
router.route("/addblog").post(Auth,addblog)
router.route("/showalldata").get(showalldata)
router.route("/showMydata").get(Auth,showMydata)
export default router