interface Props{
  openCount: number;
}

export function Header({ openCount }: Props){
  return (
    <div className="header">
      <h1>TaskFlow</h1>
      <p>{openCount} open tasks</p>
    </div>
  );
}