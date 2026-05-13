using PersonApp.Application.Abstractions;
using MediatR;

namespace PersonApp.Application.Contacts.Commands;

public record DeleteContactCommand(Guid Id) : ICommand;
