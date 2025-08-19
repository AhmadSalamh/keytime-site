import { useEffect, useRef, useState } from "react";
import { Button, Form } from "react-bootstrap";

import { Axios } from "../../../Api/axios";

import { useNavigate, useParams } from "react-router-dom";
import LoadingBtn from "../../../components/Dashboard/Loading/LoadingBtn/LoadingBtn";
import { BLOG } from "../../../Api/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";
import ReactQuill from "react-quill";
import QuillToolbar, { modules, formats, ArabicModules } from "./Editor";

export default function UpdateBlog() {
  // Data State
  const [form, setForm] = useState({
    title: "",
    title_ar: "",
    googleDescription: "",
    googleDescription_ar: "",
    googleTitle: "",
    googleTitle_ar: "",
    keywords: [],
    arabicKeywords: [],
    alt: "",
  });
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState("");
  const [arabicValue, setArabicValue] = useState("");
  const [image, setImage] = useState("");
  const [keywords, setKeywords] = useState([]);
  const [keyWordsToDelete, setKeyWordsToDelete] = useState([]);
  const [arabicKeyWordsToDelete, setArabicKeyWordsToDelete] = useState([]);
  const [currentKeyword, setCurrentKeyword] = useState("");
  const [arabicKeywords, setarabicKeywords] = useState([]);
  const [currentArabicKeywords, setCurrentArabicKeywords] = useState("");
  const { id } = useParams();

  const nav = useNavigate("");

  // Change And Submit
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("title_ar", form.title_ar);
      formData.append("blog", value);
      formData.append("blog_ar", arabicValue);
      formData.append("googleDescription", form.googleDescription);
      formData.append("googleDescription_ar", form.googleDescription_ar);
      formData.append("googleTitle", form.googleTitle);
      formData.append("googleTitle_ar", form.googleTitle_ar);
      formData.append("image", image);
      formData.append("alt", form.alt);

      for (let i = 0; i < keywords.length; i++) {
        formData.append("keywords[]", keywords[i]);
      }
      for (let i = 0; i < arabicKeywords.length; i++) {
        formData.append("arabicKeywords[]", arabicKeywords[i]);
      }
      for (let i = 0; i < keyWordsToDelete.length; i++) {
        formData.append("keywordname[]", keyWordsToDelete[i]);
      }
      for (let i = 0; i < arabicKeyWordsToDelete.length; i++) {
        formData.append("arabickeywordname[]", arabicKeyWordsToDelete[i]);
      }
      await Axios.post(`${BLOG}/${id}`, formData);
      nav("/dashboard/blogs");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  // Handle Focus
  const focus = useRef(null);
  useEffect(() => {
    focus.current.focus();
  }, []);

  // Handle KeyWords
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (currentKeyword.trim() !== "") {
        setKeywords([...keywords, currentKeyword.trim()]);
        setCurrentKeyword("");
      }
    }
  };

  const handleKeyArabicDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (currentArabicKeywords.trim() !== "") {
        setarabicKeywords([...arabicKeywords, currentArabicKeywords.trim()]);
        setCurrentArabicKeywords("");
      }
    }
  };

  const handleRemoveKeyword = (index, keyWord) => {
    const updatedKeywords = [...keywords];
    updatedKeywords.splice(index, 1);
    setKeywords(updatedKeywords);
    setKeyWordsToDelete((prev) => [...prev, keyWord]);
  };

  const handleRemoveArabicKeyword = (index, keyWord) => {
    const updatedKeywords = [...arabicKeywords];
    updatedKeywords.splice(index, 1);
    setarabicKeywords(updatedKeywords);
    setArabicKeyWordsToDelete((prev) => [...prev, keyWord]);
  };

  // Get Job

  console.log(form);

  useEffect(() => {
    Axios.get(`${BLOG}/${id}`).then((data) => {
      setForm(data.data[0]);
      setValue(data.data[0].blog);
      setArabicValue(data.data[0].blog_ar);
      const backendKeywords = data.data[0].key_word.map((item) => item.keyword);
      const backendArabicKeywords = data.data[0].arabic_key_word.map(
        (item) => item.keyword
      );
      setKeywords((prevKeywords) => [
        ...new Set([...prevKeywords, ...backendKeywords]),
      ]);
      setarabicKeywords((prevKeywords) => [
        ...new Set([...prevKeywords, ...backendArabicKeywords]),
      ]);
    });
  }, []);

  return (
    <div className="w-100">
      <div className="m-3 mb-4 shadow bg-white p-3 rounded">
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="title">
            <Form.Label>Title :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.title}
              name={"title"}
              type="text"
              placeholder={"Blog Title..."}
              ref={focus}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="title_ar">
            <Form.Label>Title (Arabic) :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.title_ar}
              name={"title_ar"}
              type="text"
              placeholder={"Blog Title In Arabic..."}
              required
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="Experience">
            <Form.Label>Image :</Form.Label>
            <Form.Control
              onChange={(e) => setImage(e.target.files[0])}
              name={"image"}
              type="file"
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="title_ar">
            <Form.Label>Alternative Text :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.alt}
              name={"alt"}
              type="text"
              placeholder={"Alternative Text..."}
              required
            />
          </Form.Group>
          <hr />
          <h5>Seo Fileds</h5>
          <Form.Group className="mb-3" controlId="googleTitle">
            <Form.Label>Google Title :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.googleTitle}
              name={"googleTitle"}
              type="text"
              placeholder={"The Title Will Show in Google Search..."}
              required
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="googleTitleAr">
            <Form.Label>Google Title (Arabic) :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.googleTitle_ar}
              name={"googleTitle_ar"}
              type="text"
              placeholder={"The Title Will Show in Google Search In Arabic..."}
              required
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="googleDescription">
            <Form.Label>Google Description :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.googleDescription}
              name={"googleDescription"}
              type="text"
              placeholder={
                "The Description Will Show in Google Search Under Title ..."
              }
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="googleDescriptionAr">
            <Form.Label>Google Description (Arabic) :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.googleDescription_ar}
              name={"googleDescription_ar"}
              type="text"
              placeholder={
                "The Description Will Show in Google Search Under Title In Arabic..."
              }
              required
            />
          </Form.Group>
          <hr />
          <h4>Blog Details</h4>
          <QuillToolbar className="test-1" />
          <ReactQuill
            theme="snow"
            className="react-quill"
            value={value}
            onChange={setValue}
            placeholder={"Write something awesome..."}
            modules={modules}
            formats={formats}
          />
          <h6 className="my-2">Arabic Blog</h6>
          <QuillToolbar className="test-2" />
          <ReactQuill
            theme="snow"
            className="react-quill"
            value={arabicValue}
            onChange={setArabicValue}
            placeholder={"Write something awesome..."}
            modules={ArabicModules}
            formats={formats}
          />
          <Form.Group controlId="keywords">
            <Form.Label>Keywords</Form.Label>
            <div className="d-flex">
              <Form.Control
                type="text"
                placeholder="Enter a keyword"
                value={currentKeyword}
                onChange={(e) => setCurrentKeyword(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
            <Form.Text className="text-muted">
              Separate keywords with spaces.
            </Form.Text>
          </Form.Group>
          {keywords.length > 0 && (
            <div className="mt-4">
              <h5>Selected Keywords:</h5>
              <div className="d-flex align-items-start gap-3 flex-wrap">
                {keywords.map((keyword, index) => (
                  <h6
                    className="m-0 bg-primary py-2 px-3 text-white rounded-pill position-relative"
                    style={{ cursor: "pointer" }}
                    key={index}
                  >
                    {keyword}
                    <FontAwesomeIcon
                      icon={faX}
                      className="text-white position-absolute bg-danger p-1 rounded-circle d-block"
                      style={{
                        top: "-2px",
                        right: "-2px",
                        fontSize: "9px",
                        width: "10px",
                        height: "10px",
                      }}
                      onClick={() => handleRemoveKeyword(index, keyword)}
                    ></FontAwesomeIcon>
                  </h6>
                ))}
              </div>
            </div>
          )}{" "}
          <Form.Group controlId="keywords">
            <Form.Label>Arabic Keywords</Form.Label>
            <div className="d-flex">
              <Form.Control
                type="text"
                placeholder="Enter a keyword"
                value={currentArabicKeywords}
                onChange={(e) => setCurrentArabicKeywords(e.target.value)}
                onKeyDown={handleKeyArabicDown}
              />
            </div>
            <Form.Text className="text-muted">
              Separate keywords with spaces.
            </Form.Text>
          </Form.Group>
          {arabicKeywords.length > 0 && (
            <div className="mt-4">
              <h5>Selected Keywords:</h5>
              <div className="d-flex align-items-start gap-3 flex-wrap">
                {arabicKeywords.map((keyword, index) => (
                  <h6
                    className="m-0 bg-primary py-2 px-3 text-white rounded-pill position-relative"
                    style={{ cursor: "pointer" }}
                    key={index}
                  >
                    {keyword}
                    <FontAwesomeIcon
                      icon={faX}
                      className="text-white position-absolute bg-danger p-1 rounded-circle d-block"
                      style={{
                        top: "-2px",
                        right: "-2px",
                        fontSize: "9px",
                        width: "10px",
                        height: "10px",
                      }}
                      onClick={() => handleRemoveArabicKeyword(index, keyword)}
                    ></FontAwesomeIcon>
                  </h6>
                ))}
              </div>
            </div>
          )}
          <Button className="mt-5" variant="primary" type="submit">
            {loading ? <LoadingBtn /> : "Update Blog "}
          </Button>
        </Form>
      </div>
    </div>
  );
}
