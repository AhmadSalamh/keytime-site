import Button from "react-bootstrap/Button";

import { Axios } from "../../../Api/axios";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "react-query";

import TableShow from "../../../components/Dashboard/Table/Table";
import { NEWS } from "../../../Api/api";
import { useEffect, useState } from "react";

export default function DashNews() {
  // Pagination States
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [total, setTotal] = useState(0);
  // Search State
  const [searchTable, setSearchTable] = useState("");
  // Table Header
  const header = [
    {
      key: "title",
      name: "Blog Title",
    },
    {
      key: "img",
      name: "Blog Image",
    },

    {
      key: "created_at",
      name: "Created At",
    },
    {
      key: "updated_at",
      name: "Updated At",
    },
  ];

  // Api Operations

  const queryClient = useQueryClient();

  const {
    data: products,
    isLoading: dataLoading,
    refetch,
    isFetching,
  } = useQuery({
    queryFn: () =>
      (searchTable.length > 0 ? Axios.post : Axios.get)(
        `${NEWS}${
          searchTable?.length > 0 ? `/search?title=${searchTable}&` : "?"
        }page=${page}&limit=${limit}`
      ),
    queryKey: ["dashNews"],
    refetchOnWindowFocus: false,
  });

  const { isLoading, isSuccess, mutateAsync } = useMutation({
    mutationFn: async (id) => await Axios.delete(`${NEWS}/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["dashNews"]);
    },
  });

  // Pagination Change Total

  useEffect(() => {
    setTotal(products?.data?.total);
  }, [products]);

  // Refetching Data

  useEffect(() => {
    refetch();
  }, [limit, refetch, page]);

  // Searching Debounce

  useEffect(() => {
    const debounce = setTimeout(() => {
      refetch();
    }, 500);

    return () => clearTimeout(debounce);
  }, [searchTable]);

  return (
    <div className="w-100">
      <div className="d-flex justify-content-between align-items-center p-3">
        <h2 className="line">News</h2>
        <Link to={"/dashboard/news/add"}>
          <Button variant="primary">Add News</Button>
        </Link>
      </div>
      <div className="m-3">
        <TableShow
          // Data
          header={header}
          data={products?.data?.data}
          // Actions
          action
          delete={mutateAsync}
          searchItem="title"
          // Loadings
          deleteLoading={isLoading}
          isSuccess={isSuccess}
          isLoading={dataLoading}
          isFetching={isFetching}
          // Pagination
          page={page}
          setPage={setPage}
          limit={limit}
          setLimit={setLimit}
          total={total}
          setSearchTable={setSearchTable}
        />
      </div>
    </div>
  );
}
