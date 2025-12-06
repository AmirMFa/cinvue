import {
  CinCrudModel,
  CinExpose,
  CinId,
  CinLabel,
  CinText,
  CinModel,
  CinBoolean,
} from "cints-core";
import { commentCrudDataRepository } from "./comment_data";
import { CinModelIcon } from "cinvue";
import customForm from "../components/customForm.vue";

@CinCrudModel({
  dataRepository: new commentCrudDataRepository(),
  name: "comment",
  path: "comment",
  selectedTable: false,
  updateOptions: { enable: true },
  deleteOptions: { enable: true },
  createOptions: { enable: true },
  viewPageOptions: {
    enable: true,
    customComponent: { component: customForm, props: { test: "tets " } },
  },
})
@CinExpose()
@CinModelIcon({ icon: "pi pi-comment" })
export class CommentModel extends CinModel {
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
  id: number;

  @CinLabel(1)
  @CinText()
  user: string;

  @CinText()
  comment: string;

  @CinBoolean()
  test?: boolean;

  // permission?: PermissionModel;
}
