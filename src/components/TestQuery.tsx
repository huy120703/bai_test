"use client";

import { useQuery } from "@tanstack/react-query";

export default function TestQuery() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["reqres-test"],
    queryFn: async () => {
      const res = await fetch("https://reqres.in/api/users?page=1");
      return res.json();
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error fetching</p>;

  return <p>Dữ liệu API: {data?.data?.length ?? 0} users</p>;
}
