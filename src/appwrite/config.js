import conf from "../conf/conf.js";
import { Client, ID, TablesDB, Storage, Query } from "appwrite";

export class Service {
  client = new Client();
  databases;
  bucket;

  constructor() {
    // Defensive: ensure endpoint is a valid string before passing to Appwrite client.
    // Some environments may not populate import.meta.env and conf.endpoint could be undefined.
    const endpoint =
      conf.endpoint && conf.endpoint !== "undefined"
        ? conf.endpoint
        : typeof window !== "undefined"
        ? `${window.location.origin}/v1`
        : undefined;

    if (!endpoint) {
      console.error(
        "Appwrite endpoint is not defined. Please set VITE_APPWRITE_ENDPOINT in your .env file or provide a valid endpoint."
      );
    } else {
      this.client.setEndpoint(endpoint).setProject(conf.projectId);
    }

    this.databases = new TablesDB(this.client);
    this.bucket = new Storage(this.client);
  }

  async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
      return await this.databases.createRow({
        databaseId: conf.databaseId,
        tableId: conf.tableId,
        rowId: slug,
        data: {
          title,
          content,
          featuredImage,
          status,
          userId,
        },
      });
    } catch (error) {
      console.log("Appwrite serive :: createPost :: error", error);
    }
  }
  async updatePost(slug, { title, content, featuredImage, status }) {
    try {
      return await this.databases.updateRow({
        databaseId: conf.databaseId,
        tableId: conf.tableId,
        rowId: slug,
        data: {
          title,
          content,
          featuredImage,
          status,
        },
      });
    } catch (error) {
      console.log("Appwrite serive :: updatePost :: error", error);
    }
  }

  async deletePost(slug) {
    try {
      await this.databases.deleteRow({
        databaseId: conf.databaseId,
        tableId: conf.tableId,
        rowId: slug,
      });
      return true;
    } catch (error) {
      console.log("Appwrite serive :: deletePost :: error", error);
    }
  }
  async getPost(slug) {
    try {
      return await this.databases.getRow({
        databaseId: conf.databaseId,
        tableId: conf.tableId,
        rowId: slug,
      });
    } catch (error) {
      console.log("Appwrite serive :: getPost :: error", error);
      return false;
    }
  }
  async getPosts(queries = [Query.equal("status", "active")]) {
    try {
      return await this.databases.listRows({
        databaseId: conf.databaseId,
        tableId: conf.tableId,
        queries,
      });
    } catch (error) {
      console.log("Appwrite serive :: getPosts :: error", error);
      return false;
    }
  }

  //file upload
  async uploadFile(file) {
    try {
      return await this.bucket.createFile({
        bucketId: conf.bucketId,
        fileId: ID.unique(),
        file,
      });
    } catch (error) {
      console.log("Appwrite serive :: uploadFile :: error", error);
      return false;
    }
  }

  async deleteFile(fileId) {
    try {
      return await this.bucket.deleteFile({ bucketId: conf.bucketId, fileId });
    } catch (error) {
      console.log("Appwrite serive :: deleteFile :: error", error);
    }
  }
  getFilePreview(fileId) {
    return this.bucket.getFilePreview({ bucketId: conf.bucketId, fileId });
  }
}
const service = new Service();
export default service;
