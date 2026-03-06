import dayjs from "dayjs";


export interface Task {
  id: number;
  title: string;
  date: dayjs.Dayjs;
  important: boolean;
}