import {
  CinArray,
  CinCopyable,
  CinCrudModel,
  CinDate,
  CinEnum,
  CinExclude,
  CinExpose,
  CinFile,
  CinFileType,
  CinFilterable,
  CinId,
  CinLabel,
  CinModel,
  CinPassword,
  CinPhoneNumber,
  CinRelation,
  CinSearchable,
  CinSortable,
  CinTab,
  CinText,
  CrudActionsEnum,
  CinDateStructure,
  CinSection,
  CinObject,
  CinEmail,
  CinExposeTranslate,
  CinExcludeTranslate,
} from "cints-core";
import { UserCrudDataRepository } from "./user_data";
import { CinModelIcon } from "cinvue";
import { MultiLanguageTextModel } from "./MultiLanguageTextModel";
import { CommentModel } from "./comment";

export enum UserStatus {
  active,
  deleted,
}

export enum Gender {
  Male = "male",
  Female = "female",
}
// const testFun = (...data: unknown[]) => {
//   //console.log("09876", data);
// };

@CinCrudModel({
  dataRepository: new UserCrudDataRepository(),
  name: "user",
  path: "user",
  selectedTable: true,
  actionOptions: { showActions: true, flatRowAction: false },
  updateOptions: { enable: true },
  deleteOptions: { enable: true },
  createOptions: { enable: true },
  viewPageOptions: {
    enable: true,
  },
  // actionOptions: { flatRowAction: true }
})
@CinExpose()
@CinExposeTranslate()
// @CinAction({
//   icon: "pi pi-pencil",
//   label: "testFun",
//   run: testFun,
// })
@CinModelIcon({ icon: "pi pi-user" })
export class UserModel extends CinModel {
  // @CinBoolean()
  // get hasPassword(): boolean {
  //   return Boolean(this.password)
  // }
  // roles?: NestedRoleDto[]
  // permissions: PermissionDto[]
  // notificationConfig: UserNotificationConfigDto

  // @CinTab({ priority: 1, label: 'tab 4' })
  // @CinCopyable()
  // @CinExclude([CrudComponents.UpdateForm, CrudComponents.CreateForm])
  // @CinSortable()
  // @CinFilterable()

  @CinId()
  id: number | string;

  @CinSearchable()
  @CinExposeTranslate()
  @CinSortable()
  // @CinValidation(yup.string().required())
  @CinText()
  lastName!: string;

  @CinExcludeTranslate()
  @CinEmail()
  email?: string;

  @CinText()
  @CinLabel()
  @CinSearchable()
  firstName!: string;

  @CinTab({ label: "tab 1", priority: 1 })
  @CinExclude([CrudActionsEnum.Index, CrudActionsEnum.View, CrudActionsEnum.Update])
  @CinEnum(UserStatus)
  status?: UserStatus;

  @CinExclude([CrudActionsEnum.Index])
  @CinEnum(Gender)
  gender?: Gender;

  @CinCopyable()
  @CinTab({ label: "tab 1", priority: 1 })
  @CinSection({ label: "section 1", priority: 1 })
  @CinPhoneNumber()
  phoneNumber: string;

  @CinExclude([CrudActionsEnum.Index, CrudActionsEnum.View, CrudActionsEnum.Update])
  @CinPassword()
  password: string;

  @CinDate({ dateOptions: CinDateStructure.Date })
  @CinExclude([CrudActionsEnum.Index, CrudActionsEnum.View, CrudActionsEnum.Update])
  @CinFilterable()
  birthDate: Date;

  @CinDate({ dateOptions: CinDateStructure.Date })
  @CinExclude([CrudActionsEnum.Index, CrudActionsEnum.View])
  @CinFilterable()
  createDate?: Date;

  @CinFilterable()
  // @CinSection({ label: "cityName", priority: 0 })
  @CinObject({ model: MultiLanguageTextModel, tableMode: true })
  cityName?: MultiLanguageTextModel;

  @CinFilterable()
  @CinRelation(UserModel)
  owner?: Partial<UserModel>;

  // @CinFilterable()
  // @CinRelation(PermissionModel)
  // permission?: PermissionModel;

  @CinFilterable()
  @CinArray()
  @CinRelation({
    discriminatorKey: "gender",
    discriminators: { Gender },
  })
  comment?: CommentModel[];
  // @CinCustomFieldComponent({ component: CustomComponent, props: { test: "test component " } })
  // @CinRelation(CommentModel)

  @CinExclude([CrudActionsEnum.Index, CrudActionsEnum.View, CrudActionsEnum.Update])
  @CinFile({ fileType: CinFileType.PDF, maxFileSize: 1000000 })
  file?: File;

  // @CinAction({
  //   icon: "my-icon",
  //   label: "My Action",
  // })
  // static myAction(...data: unknown[]) {
  //   //console.log("data12345", data);
  // }

  // @CinAction({
  //   icon: "pi pi-pencil",
  //   label: "My Action2",
  // })
  // static myAction2(...data: unknown[]) {
  //   //console.log("data", data);
  // }
}
