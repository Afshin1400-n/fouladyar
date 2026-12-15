
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import useStore from "../../store/store";

// -------------------- Types --------------------

type InvoiceRow = {
  id: number;
  length: string;
  width: string;
  thickness: string;
  quantity: string;
  bundle: string;
  cutType: string;
};

type Order = {
  id: string | number;
  orderNumber: string;
  customerId: string | number;
  customerName: string;
  productType: string;
  brand: string;
  length: number | string;
  width: number | string;
  thickness: number | string;
  quantity: number | string;
  totalWeight: number;
  cutWeight: number;
  remainingWeight: number;
  status: string;
  date: string;
  invoiceIssued?: boolean;
  invoiceNumber?: string;
  invoiceDate?: string;
};

type InvoiceItem = {
  row: number;
  productType: string;
  brand: string;
  thickness: number | string;
  width: number | string;
  length: string;
  quantity: string;
  bundle: string;
  weight: number;
  cutType: string;
};

type InvoicePayload = {
  id: string;
  orderId: string | number;
  orderNumber: string;
  customerId: string | number;
  customerName: string;
  date: string;
  status: string;
  items: InvoiceItem[];
  totalItems: number;
  totalWeightInvoices: number;
  notes: string | null;
  createdAt: string;
};

type CutType = {
  id: string;
  label: string;
};

type ApiInvoice = {
  totalWeightInvoices?: number;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

// -------------------- Component --------------------

export default function InvoicePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const { currentUser, isAuthenticated, logout } = useStore();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [remainingWeight, setRemainingWeight] = useState(0);
  const [notes, setNotes] = useState("");

  const [rows, setRows] = useState<InvoiceRow[]>([
    {
      id: 1,
      length: "",
      width: "",
      thickness: "",
      quantity: "",
      bundle: "",
      cutType: "",
    },
  ]);

  const cutTypes: CutType[] = [
    { id: "flat_thick", label: "صاف ضخیم" },
    { id: "flat_thin", label: "صاف نازک" },
    { id: "shutter_b", label: "کرکره نوع B" },
    { id: "shutter_small", label: "کرکره ریز" },
    { id: "trapezoidal", label: "ذوزنقه" },
    { id: "corrugated", label: "موجدار" },
    { id: "perforated", label: "سوراخدار" },
    { id: "custom", label: "سفارشی" },
  ];

  // -------------------- Authentication --------------------

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  // -------------------- Fetch Order --------------------

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const id = params.id;

        const allOrdersRes = await axios.get<Order[]>(
          `${API_URL}/orders`
        );

        const foundOrder = allOrdersRes.data.find(
          (item) => String(item.orderNumber) === String(id)
        );

        if (foundOrder) {
          setOrder(foundOrder);

          const invoiceRes = await axios.get<ApiInvoice[]>(
            `${API_URL}/invoice`,
            {
              params: {
                orderId: foundOrder.id,
              },
            }
          );

          const orderInvoices = invoiceRes.data;

          const totalCutWeight = orderInvoices.reduce(
            (sum, invoice) =>
              sum + (invoice.totalWeightInvoices || 0),
            0
          );

          const remaining = Math.round(
            (foundOrder.totalWeight || 0) - totalCutWeight
          );

          setRemainingWeight(remaining);

          setRows([
            {
              id: 1,
              length: String(foundOrder.length || ""),
              width: String(foundOrder.width || ""),
              thickness: String(foundOrder.thickness || ""),
              quantity: String(foundOrder.quantity || ""),
              bundle: "",
              cutType: "",
            },
          ]);
        } else {
          setOrder(null);
        }
      } catch (error: unknown) {
        console.error("❌ Error fetching order:", error);
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchOrder();
    }
  }, [params.id, isAuthenticated]);

  // -------------------- Calculations --------------------

  const calculateRowWeight = (row: InvoiceRow): number => {
    const length = parseFloat(row.length) || 0;
    const width = parseFloat(row.width) || 0;
    const thickness = parseFloat(row.thickness) || 0;
    const quantity = parseFloat(row.quantity) || 0;

    const density = 7.85;

    return Math.round(
      length * width * thickness * density * quantity
    );
  };

  const calculateTotalWeight = (): number => {
    return rows.reduce(
      (sum, row) => sum + calculateRowWeight(row),
      0
    );
  };

  const calculateTotalBundle = (): number => {
    return rows.reduce(
      (sum, row) => sum + (parseFloat(row.bundle) || 0),
      0
    );
  };

  // -------------------- Row Management --------------------

  const addRow = () => {
    const newId =
      rows.length > 0
        ? Math.max(...rows.map((row) => row.id)) + 1
        : 1;

    setRows((prev) => [
      ...prev,
      {
        id: newId,
        length: String(order?.length || ""),
        width: String(order?.width || ""),
        thickness: String(order?.thickness || ""),
        quantity: "",
        bundle: "",
        cutType: "",
      },
    ]);
  };

  const removeRow = (id: number) => {
    if (rows.length <= 1) {
      alert("حداقل یک ردیف باید وجود داشته باشد");
      return;
    }

    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  const updateRow = (
    id: number,
    field: keyof Omit<InvoiceRow, "id">,
    value: string
  ) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, [field]: value }
          : row
      )
    );
  };

  // -------------------- Logout --------------------

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  // -------------------- Submit Invoice --------------------

  const handleInvoiceSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const currentOrder = order;

    if (!currentOrder) {
      alert("❌ حواله پیدا نشد");
      return;
    }

    setSubmitting(true);

    try {
      const totalWeightInvoices = calculateTotalWeight();
      const totalBundle = calculateTotalBundle();

      if (currentOrder.remainingWeight <= 0) {
        alert("❌ وزن باید بزرگتر از صفر باشد");
        return;
      }

      if (totalWeightInvoices <= 0) {
        alert("❌ وزن باید بزرگتر از صفر باشد");
        return;
      }

      if (totalBundle < 1) {
        alert("❌ مجموع بندل‌ها باید حداقل 1 باشد");
        return;
      }

      if (totalWeightInvoices > currentOrder.remainingWeight) {
        alert(
          `❌ وزن وارد شده (${totalWeightInvoices} kg) از وزن باقی‌مانده (${currentOrder.remainingWeight} kg) بیشتر است!`
        );
        return;
      }

      const invoiceItems: InvoiceItem[] = rows.map(
        (row, index) => {
          const rowWeight = calculateRowWeight(row);

          return {
            row: index + 1,
            productType: currentOrder.productType,
            brand: currentOrder.brand,
            thickness:
              row.thickness || currentOrder.thickness,
            width: row.width || currentOrder.width,
            length: row.length,
            quantity: row.quantity,
            bundle: row.bundle,
            weight: rowWeight,
            cutType: row.cutType || "standard",
          };
        }
      );

      const invoicePayload: InvoicePayload = {
        id: `INV-${Date.now()}`,
        orderId: currentOrder.id,
        orderNumber: currentOrder.orderNumber,
        customerId: currentOrder.customerId,
        customerName: currentOrder.customerName,
        date: new Date().toISOString(),
        status: "ثبت صورت برش",
        items: invoiceItems,
        totalItems: invoiceItems.length,
        totalWeightInvoices,
        notes: notes.trim() || null,
        createdAt: new Date().toISOString(),
      };

      await axios.post(
        `${API_URL}/invoice`,
        invoicePayload
      );

      const currentOrderRes = await axios.get<Order>(
        `${API_URL}/orders/${currentOrder.id}`
      );

      const currentCutWeight =
        currentOrderRes.data.cutWeight || 0;

      const newCutWeight = Math.round(
        currentCutWeight + totalWeightInvoices
      );

      const newRemainingWeight = Math.round(
        (currentOrder.totalWeight || 0) - newCutWeight
      );

      let newStatus = currentOrder.status;

      if (newRemainingWeight <= 0) {
        newStatus = "تکمیل شده";
      } else if (newCutWeight > 0) {
        newStatus = "صورت برش شده";
      }

      const updatedOrder = await axios.patch<Order>(
        `${API_URL}/orders/${currentOrder.id}`,
        {
          status: newStatus,
          cutWeight: newCutWeight,
          remainingWeight: newRemainingWeight,
          invoiceIssued: true,
          invoiceNumber: invoicePayload.id,
          invoiceDate: new Date().toISOString(),
        }
      );

      setOrder(updatedOrder.data);
      setRemainingWeight(newRemainingWeight);

      setRows([
        {
          id: 1,
          length: String(currentOrder.length || ""),
          width: String(currentOrder.width || ""),
          thickness: String(currentOrder.thickness || ""),
          quantity: "",
          bundle: "",
          cutType: "",
        },
      ]);

      setNotes("");
      setShowModal(false);

      if (newRemainingWeight <= 0) {
        alert(
          "✅ صورت‌برش با موفقیت ثبت شد و حواله تکمیل گردید!"
        );
      } else {
        alert(
          `✅ صورت‌برش با موفقیت ثبت شد! وزن باقی‌مانده: ${newRemainingWeight} kg`
        );
      }

      router.refresh();
    } catch (error: unknown) {
      console.error("Error submitting invoice:", error);

      if (axios.isAxiosError(error)) {
        if (error.response) {
          const message =
            typeof error.response.data === "string"
              ? error.response.data
              : "مشکلی در سرور وجود دارد";

          alert(`❌ خطا: ${message}`);
        } else if (error.request) {
          alert("❌ خطا در ارتباط با سرور");
        } else {
          alert(`❌ خطا: ${error.message}`);
        }
      } else if (error instanceof Error) {
        alert(`❌ خطا: ${error.message}`);
      } else {
        alert("❌ خطای ناشناخته‌ای رخ داده است");
      }
    } finally {
      setSubmitting(false);
    }
  };

  // -------------------- Guards --------------------

  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-slate-50"
        dir="rtl"
      >
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-500">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-slate-50"
        dir="rtl"
      >
        <div className="text-center">
          <p className="text-red-500 text-lg">
            ❌ حواله‌ای با این شماره یافت نشد
          </p>

          <p className="text-slate-500 text-sm mt-2">
            ID: {params.id}
          </p>

          <Link
            href="/dashboard"
            className="text-blue-600 hover:text-blue-700 mt-4 inline-block"
          >
            بازگشت به داشبورد
          </Link>
        </div>
      </div>
    );
  }

  const totalWeightInvoices = calculateTotalWeight();
  const totalBundle = calculateTotalBundle();

  // -------------------- JSX --------------------

  return (
    <div className="min-h-screen bg-slate-50" dir="rtl">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
              ف
            </div>

            <h1 className="text-2xl font-bold text-slate-900">
              گروه فولادیار کوروش
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
              <span className="text-blue-600 text-sm font-medium hidden sm:inline">
                {currentUser?.name}
              </span>

              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                {currentUser?.name?.charAt(0) || "م"}
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg transition text-sm font-medium"
            >
              خروج
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <div className="border-b border-slate-200 pb-6 mb-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold text-blue-600">
                  صورت‌برش
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  شماره حواله:{" "}
                  <span className="text-blue-600 font-semibold">
                    {order.orderNumber}
                  </span>
                </p>
              </div>

              <div className="text-left">
                <p className="text-sm text-slate-500">تاریخ</p>

                <p className="text-sm font-medium text-slate-900">
                  {new Date(order.date).toLocaleDateString("fa-IR")}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              جزئیات حواله
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50 rounded-xl p-4 border border-slate-200">
              <div>
                <p className="text-sm text-slate-500">نوع محصول</p>
                <p className="font-medium text-slate-900">
                  {order.productType}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">برند</p>
                <p className="font-medium text-slate-900">
                  {order.brand}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">عرض</p>
                <p className="font-medium text-slate-900">
                  {order.width}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">ضخامت</p>
                <p className="font-medium text-slate-900">
                  {order.thickness}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6 mt-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-200">
                <p className="text-sm text-slate-500">
                  وزن کل حواله
                </p>
                <p className="text-2xl font-bold text-slate-900">
                  {Math.round(order.totalWeight)} kg
                </p>
              </div>

              <div className="bg-red-50 rounded-xl p-4 text-center border border-red-100">
                <p className="text-sm text-red-600">
                  وزن برش شده
                </p>
                <p className="text-2xl font-bold text-red-600">
                  {Math.round(order.cutWeight)} kg
                </p>
              </div>

              <div className="bg-green-50 rounded-xl p-4 text-center border border-green-100">
                <p className="text-sm text-green-600">
                  وزن باقی‌مانده
                </p>
                <p className="text-2xl font-bold text-green-600">
                  {Math.round(order.remainingWeight)} kg
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6 mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowModal(true)}
              disabled={order.remainingWeight <= 0}
              className={`px-8 py-3 font-semibold rounded-xl transition ${
                order.remainingWeight <= 0
                  ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700 text-white shadow-sm hover:shadow-md"
              }`}
            >
              {order.remainingWeight <= 0
                ? "✅ تکمیل شده"
                : "📝 ثبت صورت‌برش"}
            </button>
          </div>
        </div>
      </main>

      {showModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl shadow-slate-900/20 max-w-5xl w-full p-6 max-h-[90vh] overflow-y-auto border border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-slate-900">
                ثبت صورت‌برش
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 text-2xl w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition"
              >
                ✕
              </button>
            </div>

            <div className="mb-4 p-4 bg-green-50 rounded-xl text-center border border-green-200">
              <p className="text-sm text-slate-500">
                وزن باقی‌مانده قابل برش
              </p>

              <p className="text-2xl font-bold text-green-600">
                {order.remainingWeight} kg
              </p>

              <p className="text-sm text-slate-500 mt-1">
                وزن کل انتخاب شده:{" "}
                <span className="text-blue-600 font-bold">
                  {totalWeightInvoices} kg
                </span>
              </p>

              <p className="text-sm text-slate-500 mt-1">
                مجموع بندل‌ها:{" "}
                <span className="text-blue-600 font-bold">
                  {totalBundle}
                </span>
              </p>
            </div>

            <form
              onSubmit={handleInvoiceSubmit}
              className="space-y-4"
            >
              <div className="overflow-x-auto max-h-[50vh] overflow-y-auto rounded-lg border border-slate-200">
                <table className="w-full border-collapse min-w-[800px]">
                  <thead className="sticky top-0 bg-slate-50 z-10">
                    <tr className="bg-blue-50">
                      <th className="px-3 py-2 text-right text-sm font-medium text-blue-700 w-[35px] border-b border-blue-100">
                        ردیف
                      </th>
                      <th className="px-3 py-2 text-right text-sm font-medium text-blue-700 w-[150px] border-b border-blue-100">
                        نوع برش
                      </th>
                      <th className="px-3 py-2 text-right text-sm font-medium text-blue-700 w-[55px] border-b border-blue-100">
                        تعداد
                      </th>
                      <th className="px-3 py-2 text-right text-sm font-medium text-blue-700 w-[55px] border-b border-blue-100">
                        طول
                      </th>
                      <th className="px-3 py-2 text-right text-sm font-medium text-blue-700 w-[55px] border-b border-blue-100">
                        بندل
                      </th>
                      <th className="px-3 py-2 text-right text-sm font-medium text-blue-700 w-[55px] border-b border-blue-100">
                        عرض
                      </th>
                      <th className="px-3 py-2 text-right text-sm font-medium text-blue-700 w-[55px] border-b border-blue-100">
                        ضخامت
                      </th>
                      <th className="px-3 py-2 text-right text-sm font-medium text-blue-700 w-[60px] border-b border-blue-100">
                        وزن
                      </th>
                      <th className="px-3 py-2 text-center text-sm font-medium text-blue-700 w-[40px] border-b border-blue-100">
                        عملیات
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {rows.map((row, index) => {
                      const rowWeight = calculateRowWeight(row);

                      return (
                        <tr
                          key={row.id}
                          className="border-b border-slate-100 hover:bg-slate-50"
                        >
                          <td className="px-3 py-2 text-center text-sm text-blue-600 font-bold">
                            {index + 1}
                          </td>

                          <td className="px-3 py-2">
                            <select
                              value={row.cutType}
                              onChange={(e) =>
                                updateRow(
                                  row.id,
                                  "cutType",
                                  e.target.value
                                )
                              }
                              className="w-full px-2 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition text-slate-900"
                              required
                            >
                              <option value="">انتخاب...</option>

                              {cutTypes.map((type) => (
                                <option
                                  key={type.id}
                                  value={type.id}
                                >
                                  {type.label}
                                </option>
                              ))}
                            </select>
                          </td>

                          <td className="px-3 py-2">
                            <input
                              type="number"
                              step="1"
                              min={1}
                              value={row.quantity}
                              onChange={(e) =>
                                updateRow(
                                  row.id,
                                  "quantity",
                                  e.target.value
                                )
                              }
                              placeholder="0"
                              className="w-full px-2 py-2 text-sm border border-slate-200 rounded-lg focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition text-slate-900 text-center"
                            />
                          </td>

                          <td className="px-3 py-2">
                            <input
                              type="number"
                              step="0.01"
                              min={0.25}
                              value={row.length}
                              onChange={(e) =>
                                updateRow(
                                  row.id,
                                  "length",
                                  e.target.value
                                )
                              }
                              placeholder="0"
                              className="w-full px-2 py-2 text-sm border border-slate-200 rounded-lg focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition text-slate-900 text-center"
                            />
                          </td>

                          <td className="px-3 py-2">
                            <input
                              type="number"
                              step="1"
                              min={0}
                              value={row.bundle}
                              onChange={(e) =>
                                updateRow(
                                  row.id,
                                  "bundle",
                                  e.target.value
                                )
                              }
                              placeholder="0"
                              className="w-full px-2 py-2 text-sm border border-slate-200 rounded-lg focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition text-slate-900 text-center"
                            />
                          </td>

                          <td className="px-3 py-2">
                            <input
                              type="number"
                              step="0.01"
                              value={row.width}
                              onChange={(e) =>
                                updateRow(
                                  row.id,
                                  "width",
                                  e.target.value
                                )
                              }
                              placeholder="0"
                              className="w-full px-2 py-2 text-sm border border-slate-200 rounded-lg outline-none text-slate-500 text-center bg-slate-50 cursor-not-allowed"
                              readOnly
                            />
                          </td>

                          <td className="px-3 py-2">
                            <input
                              type="number"
                              step="0.01"
                              value={row.thickness}
                              onChange={(e) =>
                                updateRow(
                                  row.id,
                                  "thickness",
                                  e.target.value
                                )
                              }
                              placeholder="0"
                              className="w-full px-2 py-2 text-sm border border-slate-200 rounded-lg outline-none bg-slate-100 text-slate-500 cursor-not-allowed text-center"
                              readOnly
                            />
                          </td>

                          <td className="px-3 py-2 text-center font-bold text-blue-600">
                            {rowWeight}
                          </td>

                          <td className="px-3 py-2 text-center">
                            <button
                              type="button"
                              onClick={() => removeRow(row.id)}
                              className="text-red-500 hover:text-red-700 text-sm font-bold px-2 py-1 rounded-lg hover:bg-red-50 transition"
                            >
                              ✕
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <button
                type="button"
                onClick={addRow}
                className="w-full py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold rounded-lg transition border border-dashed border-blue-300"
              >
                + اضافه کردن ردیف جدید
              </button>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  توضیحات (اختیاری)
                </label>

                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="مثلاً: برش مخصوص پروژه، توضیحات فنی، یادداشت برای انبار..."
                  rows={3}
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-lg focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition text-slate-900 resize-none placeholder:text-slate-400"
                />
              </div>

              <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
                <p className="text-sm text-slate-500">
                  وزن کل انتخاب شده
                </p>

                <p className="text-2xl font-bold text-blue-600">
                  {totalWeightInvoices} kg
                </p>

                <p className="text-sm text-slate-500 mt-1">
                  مجموع بندل‌ها:{" "}
                  <span className="text-blue-600 font-bold">
                    {totalBundle}
                  </span>
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={
                    submitting ||
                    totalWeightInvoices <= 0 ||
                    totalWeightInvoices > remainingWeight ||
                    totalBundle < 1
                  }
                  className={`flex-1 py-3 font-semibold rounded-lg transition ${
                    submitting ||
                    totalWeightInvoices <= 0 ||
                    totalWeightInvoices > remainingWeight ||
                    totalBundle < 1
                      ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md"
                  }`}
                >
                  {submitting
                    ? "در حال ثبت..."
                    : "ثبت صورت‌برش"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition border border-slate-200"
                >
                  انصراف
                </button>
              </div>

              {totalWeightInvoices > remainingWeight && (
                <p className="text-red-500 text-sm text-center">
                  ⚠️ وزن کل ({totalWeightInvoices} kg) از وزن
                  باقی‌مانده ({remainingWeight} kg) بیشتر است!
                </p>
              )}

              {totalWeightInvoices <= 0 && (
                <p className="text-amber-500 text-sm text-center">
                  ⚠️ لطفاً حداقل یک ردیف با وزن بیشتر از صفر وارد کنید
                </p>
              )}

              {totalBundle < 1 && totalWeightInvoices > 0 && (
                <p className="text-red-500 text-sm text-center">
                  ⚠️ مجموع بندل‌ها باید حداقل 1 باشد (مقدار فعلی:{" "}
                  {totalBundle})
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
