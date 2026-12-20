import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const authorApp = new Hono();

const authors = [
	{ id: 1, name: "Chinua Achebe", total_books_published: 25 },
	{ id: 2, name: "Chimamanda Ngozi Adichie", total_books_published: 10 },
	{ id: 3, name: "Wole Soyinka", total_books_published: 50 },
];

authorApp.get("/", (c) => {
	return c.json({ authors }, 200);
});

authorApp.get("/:id", (c) => {
	const id = Number(c.req.param("id"));
	const author = authors.find((item) => item.id === id);

	if (!author) {
		return c.json({ error: "Author not found" }, 404);
	}

	return c.json({ author }, 200);
});

const authorSchema = z.object({
	name: z.string().min(1),
	total_books_published: z.number().int().nonnegative().default(0),
});

const updateAuthorSchema = z.object({
	name: z.string().min(1).optional(),
	total_books_published: z.number().int().nonnegative().optional(),
});

authorApp.post("/", zValidator("json", authorSchema), (c) => {
	const { name, total_books_published } = c.req.valid("json");
	const newAuthor = { id: authors.length + 1, name, total_books_published };
	authors.push(newAuthor);
	return c.json({ author: newAuthor }, 201);
});

authorApp.put("/:id", zValidator("json", updateAuthorSchema), (c) => {
	const id = Number(c.req.param("id"));
	const author = authors.find((item) => item.id === id);

	if (!author) {
		return c.json({ error: "Author not found" }, 404);
	}

	const { name, total_books_published } = c.req.valid("json");
	if (name !== undefined) {
		author.name = name;
	}
	if (total_books_published !== undefined) {
		author.total_books_published = total_books_published;
	}
	return c.json({ author }, 200);
});

authorApp.delete("/:id", (c) => {
	const id = Number(c.req.param("id"));
	const index = authors.findIndex((item) => item.id === id);

	if (index === -1) {
		return c.json({ error: "Author not found" }, 404);
	}

	const deleted = authors.splice(index, 1)[0];
	return c.json({ message: "Author deleted successfully", author: deleted }, 200);
});

export default authorApp;
