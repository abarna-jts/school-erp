import React, { useState, useEffect } from "react";
import apiClient from "../../api/apiClient";
import { Container, Grid, Skeleton, useTheme } from "@mui/material";
import {
  PeopleAltRounded,
  CurrencyRupeeRounded,
  TrendingUpRounded,
  AccessTimeRounded,
} from "@mui/icons-material";
import StatCard from "./components/dashboard/StatCard";
import LatestPaymentsTable from "./components/dashboard/LatestPaymentsTable";
import ChartComponent from "./components/dashboard/PaymentReport";

const Dashboard = () => {
  const theme = useTheme();
  const [stats, setStats] = useState({
    totalStudents: 0,
    todayPayments: 0,
    lastMonthPayments: 0,
    pendingAmount: 0,
    pendingCount: 0,
  });

  const [todayPayment, setTodayPayment] = useState(null);
  const [monthlyPayment, setMonthlyPayment] = useState(null);
  const [studentCount, setStudentCount] = useState(0);
  const [latestPayments, setLatestPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [paymentsRes, countsRes, monthlyPayment] = await Promise.all([
          apiClient.get("admin/latest-payments"),
          apiClient.get("admin/counts"),
          apiClient.get("admin/monthlyPayment") 
        ]);

        setLatestPayments(paymentsRes.data.data || []);
        setMonthlyPayment(countsRes.data.data.revenueComparison);
        setTodayPayment(countsRes.data.data.paymentComparison);
        setStudentCount(countsRes.data.data.studentCount);

        // Update stats
        setStats(prev => ({
          ...prev,
          totalStudents: countsRes.data.data.studentCount,
          todayPayments: countsRes.data.data.paymentComparison?.today_amount || 0,
          lastMonthPayments: countsRes.data.data.revenueComparison?.current_month_revenue || 0,
        }));



        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, [theme]);

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Grid container spacing={3}>
          {[...Array(4)].map((_, i) => (
            <Grid key={i} item xs={12} sm={6} md={3}>
              <Skeleton variant="rounded" height={160} />
            </Grid>
          ))}
          <Grid item xs={12} md={6}>
            <Skeleton variant="rounded" height={400} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Skeleton variant="rounded" height={400} />
          </Grid>
          <Grid item xs={12}>
            <Skeleton variant="rounded" height={400} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Stats Cards Row */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            loading={loading}
            icon={<PeopleAltRounded fontSize="medium" />}
            title="Total Students"
            value={studentCount}
            trend={100}
            color={theme.palette.primary.main}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            loading={loading}
            icon={<CurrencyRupeeRounded fontSize="medium" />}
            title="Today's Revenue"
            value={`₹${todayPayment?.today_amount?.toLocaleString("en-IN") || 0}`}
            subtitle="Updated 1 hour ago"
            trend={Number(todayPayment?.percentage_difference || 0)}
            color={theme.palette.success.main}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            loading={loading}
            icon={<TrendingUpRounded fontSize="medium" />}
            title="Last Month Revenue"
            value={`₹${Number(monthlyPayment?.current_month_revenue || 0).toLocaleString("en-IN")}`}
            subtitle={monthlyPayment?.current_month || ""}
            trend={Number(monthlyPayment?.percentage_change || 0)}
            color={theme.palette.error.main}
          />
        </Grid>
        {/* <Grid item xs={12} sm={6} md={3}>
          <StatCard
            loading={loading}
            icon={<AccessTimeRounded fontSize="medium" />}
            title="Pending Payments"
            value={stats.pendingCount}
            subtitle={`₹${stats.pendingAmount.toLocaleString("en-IN")} outstanding`}
            trend={-2.8}
            color={theme.palette.warning.main}
          />
        </Grid> */}
      </Grid>

      {/* Table Row */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <LatestPaymentsTable payments={latestPayments} loading={loading} />
        </Grid>
        {/* <Grid item xs={12} >
          <ChartComponent />
        </Grid> */}
      </Grid>
      
    </Container>
  );
};

export default Dashboard;