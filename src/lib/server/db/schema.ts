import { pgTable, serial, integer, varchar } from 'drizzle-orm/pg-core';

export const user = pgTable('user', {
	id: serial('id').primaryKey(),
	age: integer('age'),
	name: varchar('name', { length: 256 })
});
export const joe = pgTable('joe', { id: serial('id').primaryKey(), age: integer('age') });
