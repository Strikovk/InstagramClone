import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  Chip,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  CircularProgress,
} from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { getVirtualMachines } from '../services/vmService';

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(3),
  },
  title: {
    marginBottom: theme.spacing(3),
    fontWeight: 600,
  },
  paper: {
    marginBottom: theme.spacing(3),
  },
  statusChip: {
    fontWeight: 500,
  },
  runningChip: {
    backgroundColor: '#4caf50',
    color: 'white',
  },
  stoppedChip: {
    backgroundColor: '#f44336',
    color: 'white',
  },
  pausedChip: {
    backgroundColor: '#ff9800',
    color: 'white',
  },
  statsCard: {
    textAlign: 'center',
    marginBottom: theme.spacing(2),
  },
  statsValue: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: theme.palette.primary.main,
  },
  statsLabel: {
    color: theme.palette.text.secondary,
    marginTop: theme.spacing(1),
  },
  resourceBar: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
  },
  resourceLabel: {
    fontSize: '0.875rem',
    marginBottom: theme.spacing(0.5),
  },
  tableContainer: {
    marginTop: theme.spacing(2),
  },
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '400px',
  },
  emptyState: {
    textAlign: 'center',
    padding: theme.spacing(4),
    color: theme.palette.text.secondary,
  },
}));

const getStatusChipClass = (status, classes) => {
  switch (status.toLowerCase()) {
    case 'running':
      return classes.runningChip;
    case 'stopped':
      return classes.stoppedChip;
    case 'paused':
      return classes.pausedChip;
    default:
      return '';
  }
};

export default function VMDashboard() {
  const classes = useStyles();
  const [vms, setVms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    running: 0,
    stopped: 0,
    paused: 0,
  });

  useEffect(() => {
    const fetchVMs = async () => {
      setLoading(true);
      try {
        const data = await getVirtualMachines();
        setVms(data);

        // Calculate statistics
        const newStats = {
          total: data.length,
          running: data.filter((vm) => vm.status === 'running').length,
          stopped: data.filter((vm) => vm.status === 'stopped').length,
          paused: data.filter((vm) => vm.status === 'paused').length,
        };
        setStats(newStats);
      } catch (error) {
        console.error('Error fetching VMs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVMs();

    // Set up auto-refresh every 30 seconds
    const interval = setInterval(fetchVMs, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading && vms.length === 0) {
    return (
      <div className={classes.loadingContainer}>
        <CircularProgress />
      </div>
    );
  }

  return (
    <Container maxWidth="lg" className={classes.root}>
      <Typography variant="h4" className={classes.title}>
        Virtual Machines Dashboard
      </Typography>

      {/* Statistics Cards */}
      <Grid container spacing={2} style={{ marginBottom: '2rem' }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card className={classes.statsCard}>
            <CardContent>
              <div className={classes.statsValue}>{stats.total}</div>
              <div className={classes.statsLabel}>Total VMs</div>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card className={classes.statsCard}>
            <CardContent>
              <div className={classes.statsValue} style={{ color: '#4caf50' }}>
                {stats.running}
              </div>
              <div className={classes.statsLabel}>Running</div>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card className={classes.statsCard}>
            <CardContent>
              <div className={classes.statsValue} style={{ color: '#ff9800' }}>
                {stats.paused}
              </div>
              <div className={classes.statsLabel}>Paused</div>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card className={classes.statsCard}>
            <CardContent>
              <div className={classes.statsValue} style={{ color: '#f44336' }}>
                {stats.stopped}
              </div>
              <div className={classes.statsLabel}>Stopped</div>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* VMs Table */}
      <Paper className={classes.paper}>
        {vms.length === 0 ? (
          <div className={classes.emptyState}>
            <Typography variant="h6">No virtual machines found</Typography>
            <Typography variant="body2">
              Virtual machines will appear here once they are created.
            </Typography>
          </div>
        ) : (
          <TableContainer className={classes.tableContainer}>
            <Table aria-label="virtual machines table">
              <TableHead>
                <TableRow style={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell>
                    <strong>Name</strong>
                  </TableCell>
                  <TableCell align="center">
                    <strong>Status</strong>
                  </TableCell>
                  <TableCell align="right">
                    <strong>CPU Usage</strong>
                  </TableCell>
                  <TableCell align="right">
                    <strong>Memory Usage</strong>
                  </TableCell>
                  <TableCell align="right">
                    <strong>Disk Usage</strong>
                  </TableCell>
                  <TableCell align="right">
                    <strong>Uptime</strong>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {vms.map((vm) => (
                  <TableRow key={vm.id} hover>
                    <TableCell>
                      <Typography variant="body2" style={{ fontWeight: 500 }}>
                        {vm.name}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={vm.status.charAt(0).toUpperCase() + vm.status.slice(1)}
                        className={`${classes.statusChip} ${getStatusChipClass(
                          vm.status,
                          classes
                        )}`}
                        size="small"
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Box className={classes.resourceBar}>
                        <div className={classes.resourceLabel}>{vm.cpuUsage}%</div>
                        <LinearProgress
                          variant="determinate"
                          value={vm.cpuUsage}
                          style={{
                            height: '8px',
                            borderRadius: '4px',
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align="right">
                      <Box className={classes.resourceBar}>
                        <div className={classes.resourceLabel}>{vm.memoryUsage}%</div>
                        <LinearProgress
                          variant="determinate"
                          value={vm.memoryUsage}
                          style={{
                            height: '8px',
                            borderRadius: '4px',
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align="right">
                      <Box className={classes.resourceBar}>
                        <div className={classes.resourceLabel}>{vm.diskUsage}%</div>
                        <LinearProgress
                          variant="determinate"
                          value={vm.diskUsage}
                          style={{
                            height: '8px',
                            borderRadius: '4px',
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2">{vm.uptime}</Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Last Updated */}
      <Typography variant="caption" color="textSecondary">
        Last updated: {new Date().toLocaleTimeString()}
      </Typography>
    </Container>
  );
}
