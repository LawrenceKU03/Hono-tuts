import { Hono } from "hono";
import authorApp from "./routes/author";

const app = new Hono();

const data = [
	{
		id: 1,
		name: "test1",
	},
];

app.get("/", (c) => {
	return c.json(data, 200);
});
app.route("/authors", authorApp);

export default app;
