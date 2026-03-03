import {Task} from "./App.tsx";
import {Button} from "./components/Button.tsx";

type Props = {
    title: string,
    tasks: Task[],
    date?: string
}
export const TodolistItem = ({ title, tasks, date }: Props) => {
    // const { title } = props;
    return (
        <div>
            <h3>{title}</h3>
            <div>
                <input/>
                <button>+</button>`
            </div>

            {tasks.length === 0 ? (
                <p>No tasks</p>
            ): (
            <ul>
                {tasks.map(task => {
                    return (
                        <li key={task.id}>
                            <input type="checkbox" checked={task.isDone} /> <span>{task.title}</span>
                        </li>
                    )
                })}
            </ul>
                )}
            <div>
                <Button title={'All'} />
                <Button title={'Active'} />
                <Button title={'Completed'} />
            </div>
            <div>{date}</div>
        </div>
    );
};
