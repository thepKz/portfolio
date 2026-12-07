import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Reveal from "../Reveal/Reveal";

import arrow from "../../images/arrow-2.svg";

/* VALIDATION (máy chủ kiểm lại y như vậy ở server/lien-he.mjs) */
const schema = z.object({
    name: z.string().trim().min(2, "Vui lòng nhập họ tên").max(80, "Họ tên quá dài"),
    email: z.string().trim().email("Email không hợp lệ").max(120, "Email quá dài"),
    phone: z.string().trim().regex(/^[0-9+().\s-]{6,30}$/, "Vui lòng nhập số điện thoại"),
    note: z.string().trim().min(5, "Nội dung cần ít nhất 5 ký tự").max(4000, "Nội dung tối đa 4000 ký tự"),
    // Ô bẫy: người thật không thấy, máy gửi tự động hay điền vào.
    website: z.string().optional(),
});

type FormData = z.infer<typeof schema>;
type TrangThai = { kieu: "cho" } | { kieu: "da-gui" } | { kieu: "loi"; loi: string };

const ContactSection: React.FC = () => {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<FormData>({
        resolver: zodResolver(schema)
    });

    const [trangThai, setTrangThai] = useState<TrangThai>({ kieu: "cho" });

    const onSubmit = async (data: FormData) => {
        setTrangThai({ kieu: "cho" });
        try {
            const res = await fetch("/api/lien-he", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify(data),
            });
            const kq = await res.json().catch(() => null);
            if (!res.ok || !kq?.ok) {
                setTrangThai({ kieu: "loi", loi: kq?.loi || "Chưa gửi được. Vui lòng thử lại." });
                return;
            }
            setTrangThai({ kieu: "da-gui" });
            reset();
        } catch {
            setTrangThai({ kieu: "loi", loi: "Không kết nối được. Kiểm tra mạng rồi thử lại." });
        }
    };

    const kieu = isSubmitting ? "dang-gui" : trangThai.kieu;

    return (
        <section className="wpo-contact-section" id="contact">

            <div className="container">

                <Reveal>
                    <div className="wpo-contact-wrap">

                        <div className="wpo-contact-form-area">

                            {/* TITLE */}
                            <div className="contact-title">
                                <div className="title-top">
                                    <h3>Cùng nhau,</h3>
                                </div>

                                <div className="title-item">
                                    <p>
                                        <span>Biến ý tưởng của bạn</span> thành sản phẩm phần mềm thật
                                    </p>
                                    <h3>thepKz</h3>
                                </div>
                            </div>

                            {/* FORM */}
                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                className="contact-validation-active"
                                id="contact-form-main"
                                aria-busy={isSubmitting}
                                noValidate
                            >

                                <div className="hp-field" aria-hidden="true">
                                    <label htmlFor="lh-website">Trang web</label>
                                    <input id="lh-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
                                </div>

                                <div className="row">

                                    {/* NAME */}
                                    <div className="col col-lg-6 col-md-6 col-12">
                                        <div className="input-item">
                                            <input
                                                {...register("name")}
                                                className="form-control"
                                                autoComplete="name"
                                                aria-label="Họ và tên"
                                                aria-invalid={Boolean(errors.name)}
                                                placeholder="Họ và tên *"
                                            />
                                            {errors.name && (
                                                <p className="error">{errors.name.message}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* EMAIL */}
                                    <div className="col col-lg-6 col-md-6 col-12">
                                        <div className="input-item">
                                            <input
                                                {...register("email")}
                                                type="email"
                                                className="form-control"
                                                autoComplete="email"
                                                aria-label="Email"
                                                aria-invalid={Boolean(errors.email)}
                                                placeholder="Email *"
                                            />
                                            {errors.email && (
                                                <p className="error">{errors.email.message}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* PHONE */}
                                    <div className="col col-lg-12 col-md-12 col-12">
                                        <div className="input-item">
                                            <input
                                                {...register("phone")}
                                                type="tel"
                                                className="form-control"
                                                autoComplete="tel"
                                                aria-label="Số điện thoại"
                                                aria-invalid={Boolean(errors.phone)}
                                                placeholder="Số điện thoại *"
                                            />
                                            {errors.phone && (
                                                <p className="error">{errors.phone.message}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* MESSAGE */}
                                    <div className="col col-lg-12 col-md-12 col-12">
                                        <div className="input-item">
                                            <textarea
                                                {...register("note")}
                                                className="form-control"
                                                aria-label="Nội dung"
                                                aria-invalid={Boolean(errors.note)}
                                                placeholder="Nội dung dự án của bạn *"
                                            />
                                            {errors.note && (
                                                <p className="error">{errors.note.message}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* SUBMIT */}
                                    <div className="col col-lg-12 col-md-12 col-12">
                                        <div className="submit-area">

                                            <button
                                                type="submit"
                                                className="theme-btn"
                                                disabled={isSubmitting}
                                            >
                                                <i className="icon">
                                                    <img src={arrow} alt="" />
                                                </i>

                                                <i className="link-text">
                                                    <span>{isSubmitting ? "Đang gửi" : "Gửi"}</span>
                                                    <span>{isSubmitting ? "Vui lòng chờ" : "Liên hệ"}</span>
                                                </i>
                                            </button>

                                            <div className="submit-side-text">
                                                <div className={`form-status form-status--${kieu}`} role="status" aria-live="polite">
                                                    {kieu === "dang-gui" && "Đang gửi thông tin của bạn"}
                                                    {kieu === "da-gui" && "Đã gửi. Tôi sẽ trả lời qua email sớm nhất."}
                                                    {trangThai.kieu === "loi" && !isSubmitting && trangThai.loi}
                                                </div>
                                                <p>
                                                    Thông tin chỉ dùng để tôi liên hệ lại với bạn.
                                                </p>
                                            </div>

                                        </div>
                                    </div>

                                </div>

                            </form>

                        </div>

                    </div>
                </Reveal>


            </div>

        </section>
    );
};

export default ContactSection;
