import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { addBlog, likeunlikeBlog } from "../store/slices/selected_Blog";
import toast from "react-hot-toast";
import Comment_popup from "../components/Comment_popup";
import { setOpen } from "../store/slices/commentSlice";
import { saveunsaveblog } from "../store/slices/userSlice";

export default function Ind_Blog() {
  const [blog, setBlog] = useState({});
  const [user, setUser] = useState({});
  const [isLike, setIsLike] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isFollow, setIsFollow] = useState(false);
  const comm = useSelector((state) => state.comment);
  const us = useSelector((state) => state.user);
  const bl = useSelector((state) => state.blog);
  const dispatch = useDispatch();
  const { id } = useParams();

  async function fetchBlog() {
    const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/blogs/${id}`);
    setBlog(res.data.message[0]);

    if (us && res.data.message[0].likes.includes(us._id)) setIsLike(true);
    if (bl && us.saved.includes(bl._id)) setIsSaved(true);

    dispatch(addBlog(res.data.message[0]));

    const res2 = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/users/${us._id}`);
    setUser(res2.data.message);
    if (res2.data.message.following.includes(bl.creator._id)) setIsFollow(true);
  }

  async function handleLike() {
    try {
      if (us.token) {
        await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/blogs/like/${id}`,
          {},
          { headers: { authorization: `bearer ${us.token}` } }
        );
        dispatch(likeunlikeBlog(us._id));
        setIsLike((prev) => !prev);
      } else toast.error("Please sign in first");
    } catch (error) {
      console.log(error.response);
    }
  }

  async function handleSave() {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/users/save/${id}`,
        {},
        { headers: { authorization: `bearer ${us.token}` } }
      );
      dispatch(saveunsaveblog(bl._id));
      setIsSaved((prev) => !prev);
      toast.success(res.data.message);
    } catch (err) {
      console.log(err.response);
    }
  }

  async function handleFollow() {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/users/follow/${bl.creator._id}`,
        {},
        { headers: { authorization: `bearer ${us.token}` } }
      );
      setIsFollow((prev) => !prev);
      toast.success(res.data.message);
    } catch (err) {
      console.log(err.response);
    }
  }

  useEffect(() => {
    fetchBlog();
  }, []);

  function renderList(items, style = "unordered") {
    const Tag = style === "ordered" ? "ol" : "ul";
    return (
      <Tag className="ml-6 list-disc space-y-1">
        {items.map((item, i) =>
          typeof item === "string" ? (
            <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
          ) : (
            <li key={i}>
              {item.content && (
                <span dangerouslySetInnerHTML={{ __html: item.content }} />
              )}
              {item.items && renderList(item.items, style)}
            </li>
          )
        )}
      </Tag>
    );
  }

  return (
    <div className="flex justify-center w-full relative pt-[60px] pb-20 bg-gray-50">
      <div className="w-[70vw] bg-white shadow-lg rounded-2xl p-8 flex flex-col gap-6">
        
        {/* Author Section */}
        <div className="flex items-center gap-3">
          <p className="text-gray-600">Author:</p>
          <h3 className="font-bold text-gray-800">{bl?.creator?.name}</h3>
          <button
            onClick={handleFollow}
            className="ml-4 px-3 py-1 text-sm rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-700 transition"
          >
            {isFollow ? "Unfollow" : "Follow"}
          </button>
        </div>

        {/* Title & Description */}
        <h1 className="text-3xl font-extrabold text-gray-900">{blog?.title}</h1>
        <p className="text-gray-700 text-lg leading-relaxed">{blog?.description}</p>
        {blog?.image && (
          <img
            src={blog?.image}
            alt="blog"
            className="w-full rounded-lg shadow-md my-4"
          />
        )}

        {/* Actions: Like, Comment, Save */}
        <div className="flex items-center gap-6 text-gray-700 text-sm">
          <button onClick={handleLike} className="flex items-center gap-2">
            {isLike ? (
              <i className="fi fi-sr-thumbs-up text-blue-600"></i>
            ) : (
              <i className="fi fi-rr-social-network"></i>
            )}
            <span>{bl?.likes?.length || 0} Likes</span>
          </button>

          <button
            onClick={() => dispatch(setOpen())}
            className="flex items-center gap-2"
          >
            <i className="fi fi-rr-comment"></i>
            <span>{bl?.comment?.length || 0} Comments</span>
          </button>

          <button onClick={handleSave} className="flex items-center gap-2">
            {isSaved ? (
              <i className="fi fi-sr-bookmark text-green-600"></i>
            ) : (
              <i className="fi fi-rr-bookmark"></i>
            )}
            <span>{isSaved ? "Saved" : "Save"}</span>
          </button>
        </div>

        {/* Edit option for author */}
        {us?.email === blog?.creator?.email && (
          <Link
            to={`/edit/${blog.blogId}`}
            className="text-sm text-blue-600 hover:underline"
          >
            ✏️ Edit this blog
          </Link>
        )}

        {/* Blog Content */}
        <div className="prose prose-lg max-w-none mt-6">
          {blog.content?.blocks.map((block, i) => {
            if (block.type === "header")
              return <h2 key={i} dangerouslySetInnerHTML={{ __html: block.data.text }} />;
            if (block.type === "image")
              return (
                <div key={i} className="my-4">
                  <img src={block.data.file.url} alt="content" className="rounded-lg" />
                  {block.data.caption && (
                    <p className="text-center text-gray-500 text-sm">{block.data.caption}</p>
                  )}
                </div>
              );
            if (block.type === "list")
              return <div key={i}>{renderList(block.data.items, block.data.style)}</div>;
            if (block.type === "paragraph")
              return <p key={i} dangerouslySetInnerHTML={{ __html: block.data.text }} />;
            return null;
          })}
        </div>
      </div>

      {comm.isOpen && <Comment_popup />}
    </div>
  );
}
