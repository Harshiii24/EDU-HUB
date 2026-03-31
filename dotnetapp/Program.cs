using dotnetapp.Data;
using dotnetapp.Services;
using Microsoft.EntityFrameworkCore;
using DotNetEnv;
using System;


var builder = WebApplication.CreateBuilder(args);
Env.Load();
// Add services to the container.
builder.Configuration.AddEnvironmentVariables();
builder.Services.AddControllers();
var connectionString = Environment.GetEnvironmentVariable("connStr");
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddScoped<CourseService>();
builder.Services.AddScoped<EnrollmentService>();
builder.Services.AddScoped<MaterialService>();
builder.Services.AddScoped<FeedbackService>();
builder.Services.AddDbContext<ApplicationDbContext>(e=>e.UseSqlServer(connectionString));

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
