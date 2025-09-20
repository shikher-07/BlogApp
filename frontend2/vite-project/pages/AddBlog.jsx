import axios from "axios";
import EditorJS from "@editorjs/editorjs";
import ImageTool from "@editorjs/image";
import Header from "@editorjs/header";
import CodeTool from "@editorjs/code";
import Marker from "@editorjs/marker";
import Underline from "@editorjs/underline";
import Embed from "@editorjs/embed";
import NestedList from "@editorjs/nested-list";
import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { removeBlog } from "../store/slices/selected_Blog";

export default function AddBlog() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    image: null,
  });
  const dataToBack = new FormData();
  const { token } = useSelector((state) => state.user);
  const my_blog = useSelector((state) => state.blog);
  const dispatch = useDispatch();
  const { id } = useParams();

  async function fetchBlog() {
    setFormData(my_blog);
  }

  const editorRef = useRef(null);

  function initializeEditorjs() {
    if (!editorRef.current) {
      editorRef.current = new EditorJS({
        holder: "editorjs",
        placeholder: "✍️ Start writing your blog...",
        tools: {
          header: {
            class: Header,
            inlineToolbar: true,
            config: {
              placeholder: "Enter a header",
              levels: [2, 3, 4],
              defaultLevel: 3,
            },
          },
          list: { class: NestedList, inlineToolbar: true, config: { defaultStyle: "ordered" } },
          code: { class: CodeTool, shortcut: "CMD+SHIFT+C" },
          marker: { class: Marker, shortcut: "CMD+SHIFT+M" },
          underline: Underline,
          embed: { class: Embed },
          image: {
            class: ImageTool,
            config: {
              uploader: {
                uploadByFile: async (image) => {
                  return {
                    success: 1,
                    file: { url: URL.createObjectURL(image), image },
                  };
                },
              },
            },
          },
        },
        onChange: async () => {
          const data = await editorRef.current.save();
          setFormData((prev) => ({ ...prev, content: data }));
        },
      });
    }
  }

  useEffect(() => {
    initializeEditorjs();
    return () => {
      if (editorRef.current && typeof editorRef.current.destroy === "function") {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (id) fetchBlog();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dataToBack.append("title", formData.title);
    dataToBack.append("description", formData.description);
    dataToBack.append("content", JSON.stringify(formData.content));
    dataToBack.append("image", formData.image);

    let images = [];
    formData.content.blocks.forEach((eachBlog) => {
      if (eachBlog.type === "image") {
        images.push(eachBlog.data.file.image);
      }
    });
    images.forEach((imageFile) => {
      dataToBack.append("images", imageFile);
    });

    try {
      if (!id) {
        await axios.post(`${import.meta.env.VITE_BACKEND_URL}/blogs`, dataToBack, {
          headers: { "Content-Type": "multipart/form-data", authorization: `bearer ${token}` },
        });
      } else {
        await axios.patch(`${import.meta.env.VITE_BACKEND_URL}/blogs/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data", authorization: `bearer ${token}` },
        });
      }
      toast.success("Blog saved successfully!");
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message || "Error saving blog");
    }
  };

  return !token ? (
    <Link to="/signup">signup</Link>
  ) : (
    <div className="flex justify-center items-center py-10 px-4 bg-gray-50 min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center bg-white shadow-xl rounded-2xl p-8 w-full max-w-3xl"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          {id ? "✏️ Edit Blog" : "📝 Create Blog"}
        </h1>

        {/* Title */}
        <div className="w-full mb-4">
          <label htmlFor="title" className="block text-gray-700 font-medium mb-2">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={formData.title}
            placeholder="Enter blog title..."
            className="rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 p-3 w-full shadow-sm"
            onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
          />
        </div>

        {/* Description */}
        <div className="w-full mb-4">
          <label htmlFor="des" className="block text-gray-700 font-medium mb-2">
            Description
          </label>
          <input
            id="des"
            type="text"
            value={formData.description}
            placeholder="Short description..."
            className="rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 p-3 w-full shadow-sm"
            onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
          />
        </div>

        {/* Cover Image */}
        <div className="w-full mb-6">
          <label
            htmlFor="img"
            className="flex flex-col justify-center items-center border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-100 hover:bg-gray-200 transition h-48"
          >
            {formData.image ? (
              <img
                src={typeof formData.image === "string" ? formData.image : URL.createObjectURL(formData.image)}
                className="h-full w-full object-cover rounded-lg"
              />
            ) : (
              <span className="text-gray-500">📷 Upload cover image</span>
            )}
          </label>
          <input
            id="img"
            type="file"
            className="hidden"
            onChange={(e) => setFormData((prev) => ({ ...prev, image: e.target.files[0] }))}
          />
        </div>

        {/* EditorJS */}
        <div id="editorjs" className="w-full border border-gray-200 rounded-lg shadow-sm p-4 min-h-[200px] bg-gray-50"></div>

        {/* Submit */}
        <button
          type="submit"
          className="mt-6 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-lg"
        >
          {id ? "Update Blog" : "Publish Blog"}
        </button>
      </form>
    </div>
  );
}
