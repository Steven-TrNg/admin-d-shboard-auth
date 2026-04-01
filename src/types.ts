export interface UserInfo {
  UUID_USER: string;
  username: string;
  password?: string;
  discripton: string;
  dept_id: string;
  UPDATE_USER: string;
  UPDATE_TIME: string;
}

export interface UserInGroup {
  UUID: string;
  UUID_USER: string;
  UUID_GROUP: string;
  UPDATE_USER: string;
  UPDATE_TIME: string;
}

export interface AppInfo {
  UUID_APP: string;
  App_name: string;
  app_route: string;
  app_class: string;
}

export interface GroupInfo {
  UUID_GROUP: string;
  group_name: string;
  discripton: string;
  UPDATE_USER: string;
  UPDATE_TIME: string;
}

export interface GroupApp {
  UUID_GROUP: string;
  UUID_app: string;
}
