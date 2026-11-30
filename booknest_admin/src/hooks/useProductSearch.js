import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import api from "../api/axiosClient.js";

/**
 * Custom hook tải danh sách sản phẩm theo từ khoá, danh mục, trạng thái và trang.
 * Tự động huỷ request cũ bằng AbortController khi tham số thay đổi để tránh race condition.
 */
export default function useProductSearch(params) {
    const [data, setData] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [reloadCount, setReloadCount] = useState(0);

    const q = (params?.q ?? "").trim();
    const category = params?.category ?? "";
    const status = params?.status ?? "";
    const page = params?.page ?? 1;
    const limit = params?.limit ?? 8;

    const refetch = useCallback(() => {
        setReloadCount((c) => c + 1);
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        async function load() {
            setLoading(true);
            setError(null);
            try {
                const queryParams = { page, limit };
                if (q) queryParams.q = q;
                if (category) queryParams.category = category;
                if (status) queryParams.status = status;

                const res = await api.get("/products", {
                    params: queryParams,
                    signal: controller.signal,
                });

                if (!controller.signal.aborted) {
                    setData(res.data.data);
                    setTotal(res.data.total);
                    setLoading(false);
                }
            } catch (err) {
                if (
                    axios.isCancel(err) ||
                    err?.name === "CanceledError" ||
                    err?.name === "AbortError" ||
                    controller.signal.aborted
                ) {
                    return;
                }
                setError(
                    err?.response?.data?.message ||
                        err?.message ||
                        "Đã xảy ra lỗi vui lòng thử lại"
                );
                setLoading(false);
            }
        }

        load();

        return () => {
            controller.abort();
        };
    }, [q, category, status, page, limit, reloadCount]);

    return { data, total, loading, error, refetch };
}

