import {
  CinCrudModel,
  CinExpose,
  CinLabel,
  CinModel,
  CinText,
  CinArray,
  CinId,
  CinObject
} from "cints-core";
import { PermissionCrudDataRepository } from "./permission_data";
import { MultiLanguageTextModel2 } from "./MultiLanguageTextModel";


@CinExpose()
@CinCrudModel({
  dataRepository: new PermissionCrudDataRepository(),
  name: "permission",
  path: "permission",
  updateOptions: { enable: true,},
  deleteOptions: { enable: true },
  createOptions: { enable: true },
  viewPageOptions: { enable: true },
})
export class PermissionModel extends CinModel {
  @CinId()
  id: number;

  // @CinBoolean()
  // get hasPassword(): boolean {
  //   return Boolean(this.password)
  // }
  // roles?: NestedRoleDto[]
  // permissions: PermissionDto[]
  // notificationConfig: UserNotificationConfigDto

  // @CinTab({ priority: 1, label: 'tab 4' })
  // @CinCopyable()
  // @CinSortable()
  // @CinFilterable()

  // @CinLabel(1)
  @CinText()
  permission: "root" | "admin" | "employee" | "other";

  // @CinExclude([CrudComponents.UpdateForm, CrudComponents.CreateForm])
  @CinArray()
  @CinText()
  excludeFields?: string[];

  @CinLabel()
  @CinObject({ model: MultiLanguageTextModel2, tableMode: false })
  cityName2?: MultiLanguageTextModel2;
}
// {
//     @Expose()
//     @TIsEnum(Resource)
//     resource!: Resource;

//     @Expose()
//     @TIsEnum(Action)
//     action!: Action;

//     @TIsOptional()
//     @Expose()
//     @TIsArray()
//     @Type(() => FilterOptionDto)
//     @TValidateNested({ each: true })
//     accessRules?: FilterOptionDto[];

//     @Expose()
//     @TIsOptional()
//     @TIsArray()
//     @TIsString({ each: true })
//     excludeFields?: string[];

// }
