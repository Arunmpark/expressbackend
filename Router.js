import { Router} from "express"
import { addblog, Logincontroller, Register, showalldata, showMydata} from "./Controler.js"
const router=Router()
router.route("/registerdata").post(Register)
router.route("/loginapi").post(Logincontroller)
router.route("/addblog").post(addblog)
router.route("/showalldata").get(showalldata)
router.route("/showMydata/:userId").get(showMydata)
export default router