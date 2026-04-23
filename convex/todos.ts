import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const getTodos = query({
  args: {},
  handler: async (ctx, args) => {
    const todos = await ctx.db.query("todos").order("desc").collect();
    return todos
   
  },
});

export const addTodo = mutation({
    args: {text: v.string()},
    handler: async (ctx, args) => {
        const newTodo = {
            title: args.text,
            completed: false,
            createdAt: Date.now(),
        }
        await ctx.db.insert("todos", newTodo);
    }
})

export const toggleTodo = mutation({
    args: {id: v.id("todos")},
    handler: async (ctx, args) => {
        const todo = await ctx.db.get(args.id);
        if (!todo) throw new Error("Todo not found");
        await ctx.db.patch(args.id, {completed: !todo.completed})
     }
})

export const deleteTodo = mutation({
    args: {id: v.id("todos")},
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
     }
})

export const editTodo = mutation({
    args: {id: v.id("todos"), text: v.string()},
    handler: async (ctx, args) => {
        await ctx.db.patch(args.id, {title: args.text})
     }
})

export const clearAllTodos = mutation({
    args: {},
    handler: async (ctx, args) => {
        const todos = await ctx.db.query("todos").collect();
        for (const todo of todos){
            await ctx.db.delete(todo._id);
        }
        return {deletedCount: todos.length}
     }})