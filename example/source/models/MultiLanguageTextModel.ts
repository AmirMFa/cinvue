import { CinExpose, CinModel, CinText, CinCrudModel, CinLabel, CinValidation } from "cints-core";
import * as yup from "yup";




@CinCrudModel({
  name: "MultiLanguageTextModel",
  path: "MultiLanguageTextModel",
  updateOptions: { enable: true },
  deleteOptions: { enable: true },
  createOptions: { enable: true },
  viewPageOptions: { enable: true },
})
@CinExpose()
export class MultiLanguageTextModel extends CinModel{

  @CinLabel(1)
  @CinText()
  fa?: string;

  @CinValidation(yup.string().required())
  @CinText()
  en?: string;

  @CinText()
  ar?: string;

}


@CinCrudModel({
  name: "MultiLanguageTextModel2",
  path: "MultiLanguageTextModel2",
  updateOptions: { enable: true },
  deleteOptions: { enable: true },
  createOptions: { enable: true },
  viewPageOptions: { enable: true },
})
@CinExpose()
export class MultiLanguageTextModel2 extends CinModel{

  @CinLabel(1)
  @CinText()
  fa?: string;

  @CinValidation(yup.string().required())
  @CinText()
  en?: string;

}
