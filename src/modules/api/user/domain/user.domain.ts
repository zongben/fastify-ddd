export class User {
  readonly id: string;
  readonly account: string;
  readonly hashedPwd: string;
  readonly username: string;

  constructor(props: {
    id: string;
    account: string;
    hashedPwd: string;
    username: string;
  }) {
    this.id = props.id;
    this.account = props.account;
    this.hashedPwd = props.hashedPwd;
    this.username = props.username;
  }

  changeUserName(username: string): User {
    return new User({
      ...this,
      username,
    });
  }
}
