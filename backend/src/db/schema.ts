import { pgTable, PgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const users = pgTable("users",{
    id: text("id").primaryKey(),
    email: text("email").notNull().unique(),
    name: text("name").notNull(),
    createdAt: timestamp("created_at", {mode:"date"}).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", {mode:"date"}).notNull().defaultNow()
})

export const products = pgTable("products",{
    id: uuid("id").defaultRandom().primaryKey(), //este lo generara automaticamente la Base de datos
    title: text("title").notNull(),
    description: text("name").notNull(),
    createdAt: timestamp("created_at", {mode:"date"}).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", {mode:"date"}).notNull().defaultNow(),
    imageUrl: text("image_url").notNull(),
    userId: text("user_id")
        .notNull()
        .references(() => users.id, { onDelete: "cascade"}),
})

export const comments = pgTable("comments",{
    id: uuid("id").defaultRandom().primaryKey(), //este lo generara automaticamente la Base de datos
    content: text("comment").notNull(),
    userId: text("user_id")
        .notNull()
        .references(() => users.id, { onDelete: "cascade"}),
    prductId: text("product_id")
        .notNull()
        .references(() => users.id, { onDelete: "cascade"}),
    createdAt: timestamp("created_at", {mode:"date"}).notNull().defaultNow(),
})

export const usersRelations = relations(users, ({many}) => ({
    products: many(products), //one user can have many products
    comments: many(comments), //one user can have many comments
}));

export const productsRelations = relations(products, ({one,many}) => ({
    comments: many(comments), //one user can have many comments
    // `fields` = the foreign key column in THIS table (products.userId) 
    // `references` = the primary key column in the RELATED table (users.id)
    user: one(users, {fields:[products.userId], references: [users.id]}), //only can have one user
}));

export const commentsRelations = relations(comments, ({one,many}) => ({
    product: many(products), //one user can have many comments
    // `fields` = the foreign key column in THIS table (products.userId) 
    // `references` = the primary key column in the RELATED table (users.id)
    user: one(users, {fields:[comments.userId], references: [users.id]}), //only can have one user
}));

//type inference
export type User = typeof users.$inferSelect;
export type newUser = typeof users.$inferInsert;

export type Comment = typeof comments.$inferSelect;
export type newComment = typeof comments.$inferInsert;

export type Product = typeof products.$inferSelect;
export type newProduct = typeof products.$inferInsert;
