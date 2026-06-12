namespace BugManagement.API.Models
{
    public enum BugStatus
    {
        Open,
        WorkInProgress,
        Hold,
        Closed,
        Rejected
    }

    public class Bug
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public BugStatus Status { get; set; } = BugStatus.Open;
        public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedDate { get; set; } = DateTime.UtcNow;
    }

    public class DashboardStats
    {
        public int TotalBugs { get; set; }
        public int OpenCount { get; set; }
        public int WorkInProgressCount { get; set; }
        public int HoldCount { get; set; }
        public int ClosedCount { get; set; }
        public int RejectedCount { get; set; }
    }
}
